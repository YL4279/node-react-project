import { useGetByIdProdQuery } from "./productsApiSlice"
import { useParams } from "react-router-dom"
import { Image } from 'primereact/image';
import { useSelector } from 'react-redux';
import { Button } from 'primereact/button';
import { Toast } from 'primereact/toast';
import { useRef } from 'react';
import { useAddToBasketMutation } from "../basket/basketApiSlice"
import { useNavigate } from "react-router-dom";
import '../../cssPages/productId.css'

const ProductId = () => {

    const { id } = useParams()
    const { data: product, isLoading } = useGetByIdProdQuery(id)
    const [addToBaket, { isError, error }] = useAddToBasketMutation()
    const { isUserLoggedIn } = useSelector((state) => state.auth)
    const toast = useRef(null);
    const navigate = useNavigate()

    if (isLoading) return <p>טוען...</p>;
    if (!product) return <p>לא נמצא</p>;

    const handleAddBasket = () => {
        // console.log(id);

        addToBaket({
            _id: id
        })
        if (!isError) {
            toast.current.show({ severity: 'success', summary: 'Successful', detail: 'המוצר נוסף בהצלחה', life: 3000 });
            navigate("/basket")
        }
        else {
            console.log(isError + " " + JSON.stringify(error));
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'אירעה שגיאה בהוספת המוצר לסל', life: 3000 });
        }
    }


    const icon = (<i className="pi pi-search"></i>)
    return (
        <>
            <Toast ref={toast} />
            <div className="product-details-container grid p-6 surface-ground dir-rtl">
                <div className="col-12 md:col-6 text-right">
                    <h1 className="text-900 text-2xl font-bold mb-4" >{product.productName}</h1>
                    <h3 className="text-900 text-xl font-bold mb-3" >{product.summary}</h3 >
                    <p className="mb-3" style={{ whiteSpace: "pre-line" }}>{product.descprtion}</p>
                    <p> {product.inventoryStatus} זמינות </p>
                    <p className="text-xl font-semibold mt-2">מחיר: ₪{product.Price}</p>
                    <ul className="product-list list-disc pr-4 text-right" dir="rtl" >
                        <li>2 סדינים 200×90</li>
                        <li>2 ציפיות 150×200</li>
                        <li>2 ציפיות מעוצבות 70×50</li>
                        <li>2 ציפיות חלקות 70×50</li>
                    </ul>
                    <Button label="הוספה לסל" icon="pi pi-shopping-cart" className="p-button-rounded p-button-lg" disabled={product.inventoryStatus === 'OUTOFSTOCK' || !isUserLoggedIn} onClick={handleAddBasket}></Button>
                </div>

                <div className="col-12 md:col-6 flex justify-content-center align-items-center">
                    <Image
                        src={`http://localhost:2005/${product.image}`}
                        indicatorIcon={icon}
                        alt={product.productName}
                        preview
                        className="border-round shadow-2 w-full md:w-11"
                        width="500"
                    />

                </div>
            </div>
        </>
    )
}

export default ProductId

 