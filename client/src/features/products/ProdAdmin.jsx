import React, { useState, useRef } from 'react';
import { classNames } from 'primereact/utils';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Toast } from 'primereact/toast';
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Toolbar } from 'primereact/toolbar';
import { InputTextarea } from 'primereact/inputtextarea';
import { IconField } from 'primereact/iconfield';
import { InputIcon } from 'primereact/inputicon';
import { InputNumber } from 'primereact/inputnumber';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import { Tag } from 'primereact/tag';
import '../../cssPages/prodAdmin.css'
import { useGetProductsQuery, useAddProductMutation, useDeleteProductMutation, useUpProductMutation } from "./productsApiSlice"



const ProdAdmin = () => {

    const [AddProduct, { isLoading: isAddating }] = useAddProductMutation()
    const [upProduct, { isLoading: isUpdating }] = useUpProductMutation()
    const [deleteProd, { isLoading: isDeletingSingle }] = useDeleteProductMutation()

    let emptyProduct = {
        id: "",
        productName: '',
        image: "",
        summary: "",
        Price: 0,
        rating: 0,
        inventoryStatus: 'INSTOCK',
        descprtion: '',
    };

    const [productDialog, setProductDialog] = useState(false);
    const [deleteProductDialog, setDeleteProductDialog] = useState(false);
    const [deleteProductsDialog, setDeleteProductsDialog] = useState(false);
    const [product, setProduct] = useState(emptyProduct);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [submitted, setSubmitted] = useState(false);
    const [globalFilter, setGlobalFilter] = useState([]);
    const toast = useRef(null);
    const dt = useRef([]);

    const { data: products, isLoading, isError } = useGetProductsQuery()
    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error loading products</div>;


    const formatCurrency = (value) => {
        return value.toLocaleString('he-IL', { style: 'currency', currency: 'ILS', currencyDisplay: 'symbol' }).replace('₪', '₪ ');;
    };

    const openNew = () => {
        setProduct(emptyProduct);
        setSubmitted(false);
        setProductDialog(true);
    };

    const hideDialog = () => {
        setSubmitted(false);
        setProductDialog(false);
    };

    const hideDeleteProductDialog = () => {
        setDeleteProductDialog(false);
    };

    const hideDeleteProductsDialog = () => {
        setDeleteProductsDialog(false);
    };

    if(isAddating)return(<h1>מוסיף...</h1>)
    if(isUpdating)return(<h1>מעדכן...</h1>)
    if(isDeletingSingle)return(<h1>מוחק...</h1>)

    //יצירה או עדכון מוצר
    const saveProduct = () => {
        setSubmitted(true);

        if (product.productName.trim() && product.Price>0 && product.summary && product.descprtion && product.image) {
            // let _products = [...products];
            // let _product = { ...product };

            if (product._id) {
                upProduct({
                    _id: product._id,
                    productName: product.productName,
                    Price: product.Price,
                    summary: product.summary,
                    image: product.image,
                    inventoryStatus: product.inventoryStatus,
                    rating: product.rating,
                    descprtion: product.descprtion
                })
                toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Updated', life: 3000 });
            } else {
                //יצירת מוצר חדש
                // _id,productName, Price,summary, image ,inventoryStatus,rating,descprtion

                AddProduct({
                    productName: product.productName,
                    Price: product.Price,
                    summary: product.summary,
                    image: product.image,
                    inventoryStatus: product.inventoryStatus,
                    rating: product.rating,
                    descprtion: product.descprtion
                })
                toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Created', life: 3000 });
            }
            setProductDialog(false);
            setProduct(emptyProduct);
        }
    };

    const editProduct = (product) => {
        setProduct({ ...product });
        setProductDialog(true);
    };

    const confirmDeleteProduct = (product) => {
        setProduct(product);
        setDeleteProductDialog(true);
    };

    const deleteProduct = () => {

        deleteProd(product._id)

        setDeleteProductDialog(false);
        setProduct(emptyProduct);
        toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Product Deleted', life: 3000 });
    };

    const exportCSV = () => {
        dt.current.exportCSV();
    };

    const confirmDeleteSelected = () => {
        setDeleteProductsDialog(true);
    };

    const deleteSelectedProducts = () => {
        selectedProducts.forEach(product => {
            deleteProd(product._id);
        });

        setDeleteProductsDialog(false);
        setSelectedProducts(null);
        toast.current.show({ severity: 'success', summary: 'Successful', detail: 'Products Deleted', life: 3000 });
    };

    const onInputChange = (e, name) => {
        const val = (e.target && e.target.value) || '';
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const onInputNumberChange = (e, name) => {
        const val = e.value || 0;
        let _product = { ...product };

        _product[`${name}`] = val;

        setProduct(_product);
    };

    const leftToolbarTemplate = () => {
        return (
            <div className="flex flex-wrap gap-2">
                <Button label="New" icon="pi pi-plus" severity="success" onClick={openNew} />
                <Button label="Delete" icon="pi pi-trash" severity="danger" onClick={confirmDeleteSelected} disabled={!selectedProducts || !selectedProducts.length} />
            </div>
        );
    };

    const rightToolbarTemplate = () => {
        return <Button label="Export" icon="pi pi-upload" className="p-button-help" onClick={exportCSV} />;
    };

    const imageBodyTemplate = (rowData) => {
        return <img src={`http://localhost:2005/${rowData.image}`} alt={rowData.image} className="shadow-2 border-round" style={{ width: '64px' }} />;
    };

    const priceBodyTemplate = (rowData) => {
        return formatCurrency(rowData.Price);
    };

    const ratingBodyTemplate = (rowData) => {
        return <Rating value={rowData.rating} readOnly cancel={false} />;
    };

    const statusBodyTemplate = (rowData) => {
        return <Tag value={rowData.inventoryStatus} severity={getSeverity(rowData)}></Tag>;
    };

    const actionBodyTemplate = (rowData) => {
        return (
            <React.Fragment>
                <Button icon="pi pi-pencil" rounded outlined className="mr-2" onClick={() => editProduct(rowData)} />
                <Button icon="pi pi-trash" rounded outlined severity="danger" onClick={() => confirmDeleteProduct(rowData)} />
            </React.Fragment>
        );
    };

    const getSeverity = (product) => {
        switch (product.inventoryStatus) {
            case 'INSTOCK':
                return 'success';

            case 'LOWSTOCK':
                return 'warning';

            case 'OUTOFSTOCK':
                return 'danger';

            default:
                return null;
        }
    };

    const header = (
        //search button
        <div className="flex flex-wrap gap-2 align-items-center justify-content-between">
            <h4 className="m-0">Manage Products</h4>
            <IconField iconPosition="left">
                <InputIcon className="pi pi-search" />
                <InputText type="search" onInput={(e) => setGlobalFilter(e.target.value)} placeholder="Search..." />
            </IconField>
        </div>
    );
    const productDialogFooter = (
        <React.Fragment>
            <Button label="Cancel" icon="pi pi-times" outlined onClick={hideDialog} />
            <Button label="Save" icon="pi pi-check" onClick={saveProduct} />
        </React.Fragment>
    );
    const deleteProductDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteProduct} />
        </React.Fragment>
    );
    const deleteProductsDialogFooter = (
        <React.Fragment>
            <Button label="No" icon="pi pi-times" outlined onClick={hideDeleteProductsDialog} />
            <Button label="Yes" icon="pi pi-check" severity="danger" onClick={deleteSelectedProducts} />
        </React.Fragment>
    );

    return (
        <div>
            <Toast ref={toast} />
            <div className="card">
                <Toolbar className="mb-4" left={leftToolbarTemplate} right={rightToolbarTemplate}></Toolbar>
                <DataTable ref={dt} value={products} selection={selectedProducts} onSelectionChange={(e) => setSelectedProducts(e.value)}
                    dataKey="_id" paginator rows={10} rowsPerPageOptions={[5, 10, 25]}
                    paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
                    currentPageReportTemplate="Showing {first} to {last} of {totalRecords} products" globalFilter={globalFilter} header={header}>
                    <Column selectionMode="multiple" exportable={false}></Column>
                    <Column field="_id" header="Code" sortable style={{ minWidth: '12rem' }}></Column>
                    <Column field="productName" header="Name" sortable style={{ minWidth: '16rem' }}></Column>
                    <Column field="image" header="Image" body={imageBodyTemplate}></Column>
                    <Column field="Price" header="Price" body={priceBodyTemplate} sortable style={{ minWidth: '8rem' }}></Column>
                    <Column field="rating" header="Reviews" body={ratingBodyTemplate} sortable style={{ minWidth: '12rem' }}></Column>
                    <Column field="inventoryStatus" header="Status" body={statusBodyTemplate} sortable style={{ minWidth: '12rem' }}></Column>
                    <Column body={actionBodyTemplate} exportable={false} style={{ minWidth: '12rem' }}></Column>
                </DataTable>
            </div>

            <Dialog visible={productDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Product Details" modal className="p-fluid" footer={productDialogFooter} onHide={hideDialog}>
                <div className="field">
                    <label htmlFor="image" className="font-bold">
                        Image
                    </label>
                    <InputText id="image" value={product.image} onChange={(e) => onInputChange(e, 'image')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.image })} />
                    {product.image && <img src={`http://localhost:2005/${product.image}`} alt={product.image} className="product-image block m-auto pb-3" style={{ width: "150px" }} />}
                </div>
                <div className="field">
                    <label htmlFor="name" className="font-bold">
                        Name
                    </label>
                    <InputText id="name" value={product.productName} onChange={(e) => onInputChange(e, 'productName')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.productName })} />
                </div>
                <div className="field">
                    <label htmlFor="summary" className="font-bold">
                        Summary
                    </label>
                    <InputTextarea id="summary" value={product.summary} onChange={(e) => onInputChange(e, 'summary')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.summary })}  rows={2} cols={20} />
                </div>
                <div className="field">
                    <label htmlFor="descprtion" className="font-bold">
                        Description
                    </label>
                    <InputTextarea id="description" value={product.descprtion} onChange={(e) => onInputChange(e, 'descprtion')}required autoFocus className={classNames({ 'p-invalid': submitted && !product.descprtion })}rows={3} cols={20} />
                </div>
                <div className="field">
                    <label htmlFor="inventoryStatus" className="font-bold">
                        InventoryStatus
                    </label>
                    <InputTextarea id="inventoryStatus" value={product.inventoryStatus} onChange={(e) => onInputChange(e, 'inventoryStatus')} required rows={1} cols={13} />
                </div>

                <div className="formgrid grid">
                    <div className="field col">
                        <label htmlFor="price" className="font-bold">
                            Price
                        </label>
                        <InputNumber id="Price" value={product.Price} onValueChange={(e) => onInputNumberChange(e, 'Price')} required autoFocus className={classNames({ 'p-invalid': submitted && !product.Price })} mode="currency" currency="ILS" locale="ls-he" />
                    </div>
                    <div className="field col">
                        <label htmlFor="rating" className="font-bold">
                            Rating
                        </label>
                        <InputNumber id="rating" value={product.rating} onValueChange={(e) => onInputNumberChange(e, 'rating')} />
                    </div>
                </div>
            </Dialog>

            <Dialog visible={deleteProductDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductDialogFooter} onHide={hideDeleteProductDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && (
                        <span>
                            Are you sure you want to delete <b>{product.productName}</b>?
                        </span>
                    )}
                </div>
            </Dialog>

            <Dialog visible={deleteProductsDialog} style={{ width: '32rem' }} breakpoints={{ '960px': '75vw', '641px': '90vw' }} header="Confirm" modal footer={deleteProductsDialogFooter} onHide={hideDeleteProductsDialog}>
                <div className="confirmation-content">
                    <i className="pi pi-exclamation-triangle mr-3" style={{ fontSize: '2rem' }} />
                    {product && <span>Are you sure you want to delete the selected products?</span>}
                </div>
            </Dialog>
        </div>
    );
}

export default ProdAdmin