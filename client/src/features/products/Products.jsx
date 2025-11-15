import {  useRef } from 'react';
import { useGetProductsQuery } from "./productsApiSlice"
import { useAddToBasketMutation } from "../basket/basketApiSlice"
import { Button } from 'primereact/button';
import { Rating } from 'primereact/rating';
import { Link } from 'react-router-dom';
import { Toast } from 'primereact/toast';
import { useSelector } from 'react-redux';
import { CascadeSelect } from 'primereact/cascadeselect';
import '../../cssPages/products.css'
const Products = () => {

    const toast = useRef(null);
    const { isUserLoggedIn } = useSelector((state) => state.auth)



    const { data: products = [], isLoading, } = useGetProductsQuery();
    const [addToBaket, { isError, error }] = useAddToBasketMutation()
    // console.log(isUserLoggedIn);


    //כפתור ההוהספה לסל
    const handleAddBasket = (id) => {
        // e.preventDefault()
        console.log(id);

        addToBaket({
            _id: id
        })
        if (!isError) {
            toast.current.show({ severity: 'success', summary: 'Successful', detail: 'המוצר נוסף בהצלחה', life: 3000 });
        }
        else {
            console.log(isError + " " + JSON.stringify(error));
            toast.current.show({ severity: 'error', summary: 'שגיאה', detail: 'אירעה שגיאה בהוספת המוצר לסל', life: 3000 });
        }
    }

    if (isLoading) return <div className="card flex justify-content-center">
        <CascadeSelect loading placeholder="...טוען " className="w-full md:w-14rem" breakpoint="767px" style={{ minWidth: '14rem' }} />
    </div>



    return (
        <div className="product-page">
            <Toast ref={toast} />
            <div className="product-grid">
                {products.map((product) => (
                    <div className="product-card" key={product._id}>
                        <Link to={`/products/${product._id}`}>
                            <img className="product-image" src={`http://localhost:2005/${product.image}`} alt={product.productName} />
                        </Link>
                        <div className="product-name">{product.productName}</div>
                        <div className="text-1xl font-bold text-900">{product.summary}</div>
                        <Rating value={product.rating} readOnly cancel={false} />
                        <div className="product-price">₪{product.Price}</div>
                        <Button label="הוספה לסל" icon="pi pi-shopping-cart" className="add-button" disabled={product.inventoryStatus === 'OUTOFSTOCK' || !isUserLoggedIn} onClick={() => handleAddBasket(product._id)}></Button>

                    </div>
                ))}
            </div>
        </div>

    )
}

export default Products
















