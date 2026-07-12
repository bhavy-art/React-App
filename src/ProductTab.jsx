import Product from "./Product.jsx";

function ProductTab(){
    let options = ["hi-tech", "durable", "fast"];
    return (
        <div>
            <Product title="phone" price={25000}></Product>
            <Product title="laptop" price={80000}></Product>
            <Product title="tabl" price={45000}></Product>
        </div>
    )
}

export default ProductTab;