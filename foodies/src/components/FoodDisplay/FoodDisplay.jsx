import React, { useContext } from 'react';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({category,searchText}) => {

  const {foodList} = useContext(StoreContext);
  const fileterFoods=foodList.filter(food=>(
    (category==='All'||food.category===category)&&
    food.name.toLowerCase().includes(searchText.toLowerCase())
  ));
console.log('Food List:', foodList);
  return (
    <div className="container">
      <div className="row">
        {fileterFoods.length > 0 ? (

          fileterFoods.map((food,index)=>(
            <FoodItem key={index} name={food.name} description={food.description} id={food.id} price={food.price} imageUrl={food.imageUrl}/>
          ))
        ) : (
          <div className="text-center mt-4">
            <h4>No food found.</h4>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodDisplay;
