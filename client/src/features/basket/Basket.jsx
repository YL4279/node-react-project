import { useGetBasketQuery, useAddToBasketMutation, useDeleteBaketMutation } from "./basketApiSlice"
import { DataView } from 'primereact/dataview';
import { useState, useEffect } from 'react';
import { Button } from 'primereact/button';
import { classNames } from 'primereact/utils';
import { useGetProductsQuery } from "../products/productsApiSlice"
import "../../cssPages/basket.css"

const Basket = () => {
    const { data: products = [], isError, error } = useGetBasketQuery()
    const { data: allProducts, isLoading } = useGetProductsQuery()
    const [addToBaket,] = useAddToBasketMutation()
    const [deletFromBasket,] = useDeleteBaketMutation()
    const [upProductId, setupProductId] = useState("")
    const [value1, setValue1] = useState();

    useEffect(() => {
         deletFromBasket({ productId: upProductId, quentity: value1 || 0 });       
    }, [value1,deletFromBasket, upProductId])

    const handleAdd = (id) => {
        addToBaket({ _id: id })
    }

    const deletProd = (id) => {
        // console.log(value1);
        deletFromBasket({ productId: id, quentity: 1 })
    }
    
    const handleSetValue = ({ quentity, productId }) => {
        // console.log(quentity);   
        setValue1(quentity);
        setupProductId(productId)
    };


    if (isError) return (<h2> 😢 הסל אינו זמין{error.message}</h2>)

     
    const itemTemplate = (product, index) => {
        if (isLoading) return <><h1>טוען</h1></>
        // console.log(allProducts);
        const item = allProducts.find(prod => prod._id === product.productId)
        // console.log(item);
        

        const getIcon = () => {
            return product.quentity > 1 ? "pi pi-minus" : "pi pi-trash"
        }
        return (
            <div className="col-12  sm:align-items-start " key={product.productId}>
                <div className={classNames("flex flex-column xl:flex-row xl:align-items-start p-4 gap-4", { 'border-top-1 surface-border': index !== 0 })}>
                    <img className=" w-9 sm:w-16rem xl:w-10rem shadow-2 block xl:block mx-auto border-round" src={`http://localhost:2005/${item.image}`} alt={item.productName} />
                    <div className="flex flex-column sm:flex-row justify-content-between align-items-center xl:align-items-start flex-1 gap-4">
                        <div className="flex flex-column align-items-center sm:align-items-start gap-3">
                            <div className="basket-product-title">{item.productName}</div>
                            <div className="text-md">{item.summary}</div>
                            <span className="basket-price">₪{item.Price}</span>
                        </div>
                       
                        <div className="flex items-center gap-3" >
                            <div className="up-div  flex items-center gap-3" id="vfc">
                                <Button className="up-button" icon="pi pi-plus" severity="secondary" onClick={() => { handleAdd(product.productId) }} />

                                <div className="basket-price text-2xl font-semibold ">{product.quentity} </div>
                                <Button className="up-button" icon={getIcon()} severity="secondary" onClick={() => { deletProd(product.productId) }} />
                            </div>
                            <Button className="trash-button" icon="pi pi-trash" severity="secondary" text raised onClick={() => { handleSetValue({ quentity: product.quentity, productId: product.productId }) }} />

                        </div>
                    </div>
                </div>
            </div>
        );
    };

    const listTemplate = (items) => {
        // console.log(items);
        if (!items || items.length === 0) return null
        let list = items[0].products.map((product, index) => {
            return itemTemplate(product, index);
        });
        return <div className="grid grid-nogutter">{list}</div>;
    };

    return (
        <>
            <div className="basket-page">
                <h1 className="basket-title">הסל שלך🛒</h1>
                <div className="card">
                    <DataView value={products} listTemplate={listTemplate} />
                </div>
            </div>

        </>)
}

export default Basket


