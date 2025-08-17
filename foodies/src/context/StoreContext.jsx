import { createContext, useEffect, useState } from "react";
import { fetchFoodList } from "../service/foodservice";
import axios from "axios";
import { addToCart, getCartData, removeQtyFromCart } from "../service/cartServies";
export const StoreContext=createContext(null);
export const StoreContextProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
const [quantities,setQuantities]=useState({});
const [token,setToken]=useState("");
const increaseQty=async (foodId)=>{
setQuantities((prev)=>({...prev,[foodId]:(prev[foodId] || 0)+1}));
await addToCart(foodId,token);
}
const decreaseQty=async (foodId)=>{
setQuantities((prev)=>({...prev,[foodId]:prev[foodId]>0?prev[foodId]-1:0}));
await removeQtyFromCart(foodId,token);
}
const removeFromCart=(foodId)=>{
  setQuantities(prevQuantities=>{
const updateQuantities={...prevQuantities};
delete updateQuantities[foodId];
return updateQuantities;
  })
}
  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchFoodList();
        setFoodList(data);
        if(localStorage.getItem("token")){
setToken(localStorage.getItem("token"));
await loadCartData(localStorage.getItem('token'));
        }
      } catch (error) {
        console.error("Error fetching food list:", error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);
const loadCartData=async (token)=>{
 const items=await getCartData(token);
setQuantities(items || {});
}
  const contextValue = {
    foodList,
    loading,
    error,
    increaseQty,
    decreaseQty,
    quantities,
    setQuantities,
    removeFromCart,
    token,
   setToken,
   loadCartData 
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
}