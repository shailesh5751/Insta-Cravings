import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { API_URL } from "../utils/constant";

const Body = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
        fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(`${API_URL}`);
    const json = await data.json();

      const cards =json?.data?.cards?.[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

    setRestaurants(cards);
    setFilteredRestaurants(cards);
  };

  // conditional rendering
  return restaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      <input
        type="text"
        className="search-box"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      ></input>
      <button
        onClick={() => {
          const filteredList = restaurants.filter((restaurant) =>
            restaurant?.info?.name
              .toLowerCase()
              .includes(searchText.toLowerCase())
          );
          setFilteredRestaurants(filteredList);
        }}
      >
        Search
      </button>

      <button
        className="filter-btn"
        onClick={() => {
          const filteredList = restaurants.filter(
            (res) => res.info.avgRating > 4
          );
          setFilteredRestaurants(filteredList);
        }}
      >
        Top Rated Restaurants
      </button>

      <div className="restaurant-container">
        {filteredRestaurants.map((restaurant) => (
          <RestaurantCard key={restaurant?.info?.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
