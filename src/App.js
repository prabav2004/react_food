
import Food from './Food';
const App = () => {
  let foodItems = [

  { name: "Pizza", category: "Fast Food", price: 250, quantity: 10, city: "Delhi" },

  { name: "Burger", category: "Fast Food", price: 120, quantity: 15, city: "Mumbai" },

  { name: "Biryani", category: "Main Course", price: 200, quantity: 8, city: "Hyderabad" },

  { name: "Dosa", category: "South Indian", price: 80, quantity: 20, city: "Bangalore" },

  { name: "Pasta", category: "Italian", price: 180, quantity: 12, city: "Pune" },

  { name: "Chole Bhature", category: "North Indian", price: 100, quantity: 14, city: "Delhi" },

  { name: "Paneer Tikka", category: "Starter", price: 220, quantity: 9, city: "Chandigarh" },

  { name: "Fried Rice", category: "Chinese", price: 150, quantity: 11, city: "Kolkata" },

  { name: "Ice Cream", category: "Dessert", price: 90, quantity: 25, city: "Jaipur" },

  { name: "Samosa", category: "Snack", price: 20, quantity: 30, city: "Lucknow" }

];
 

 
  return (<>
    {
      foodItems.map((food) => <Food name={food.name} category={food.category} price={food.price} quantity={food.quantity} city={food.city} />)
    }
  </>)
}

export default App;
