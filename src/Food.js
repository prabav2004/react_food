import './App.css';
const Food = ({name,category,price,quantity,city}) => {
    return (<div className="food">
    <h1>Name: {name}</h1>
    <h2>Category: {category}</h2>
    <h3>Price: {price}</h3>
    <h4>Quantity: {quantity}</h4>
    <h5>City: {city}</h5>
    </div>)
}

export default Food;