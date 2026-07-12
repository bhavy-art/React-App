import "./Product.css";

function Product({title, price, features}){
    let isDiscount = price > 30000;
    let styles = {backgroundColor : isDiscount ? "pink" :""};
    return(
        <div className="Product" style={styles}>
            <h2>{title}</h2>
            <h6>price : {price}</h6>
            {/* {price > 10000 ? <p>Discount of 5%</p> : null} */}
            {isDiscount && <p>Discount of 5%</p>}
        </div>
    )
}

export default Product;