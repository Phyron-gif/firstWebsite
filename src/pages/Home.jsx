import { Link } from "react-router-dom";
import {getProduct} from "../data/products"

export default function Home(){
    const products = getProduct()
    return(
        <>
        
        <div className="page"> 
        <div className="home-hero">
             <h1 className="home-title">Welcome to ShopHub</h1>
             <p className='home-subtitle'>Discover amazing products at great prices</p>

        </div>
        <div className="container">
            <h2 className="page-title">Our Products</h2>
            <div className="product-grid">
                {products.map((product)=>(
                    <div className="product-card" key={product.id}>
                        <img src={product.image} className="product-card-image"></img>
                        <div className="product-card-content">
                            <h3 className="product-card-name">{product.name}</h3>
                            <h3 className="product-card-price">{product.price}</h3>
                            <div className="product-card-actions">
                                <Link className="btn btn-secondary">View Details</Link>
                                <button className="btn btn-primary">Add to cart</button>
                            </div>


                        </div>
                    </div>


                ))}
            </div>
            

        </div>
        
           
        </div>
        </>
      
        
    );
}