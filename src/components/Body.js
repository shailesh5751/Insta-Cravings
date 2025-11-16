import RestaurantCard from "./RestaurantCard"
import { useState } from "react"
import restaurantList from "../utils/mockData"

const Body = () => {
    const [restaurants, setRestaurants] = useState(restaurantList);
    return (
        <div className="body">
            <button className="filter-btn" onClick={() => {
                const filteredList = restaurants.filter(
                    (res) => res.card.card.info.avgRating > 4
                )
                setRestaurants(filteredList);
            }}>
                Top Rated Restaurants
            </button>
            <div className="restaurant-container">
                {restaurants.map((restaurant)=>(
                    <RestaurantCard key={restaurant.card.card.info.id } resData={restaurant}/> ))}
            </div>
        </div>
    )
}

export default Body;