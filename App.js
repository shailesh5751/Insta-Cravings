import React from "react";
import ReactDOM from "react-dom/client"
import restaurantList from './restaurants.json';
/*
    Header
        Logo
        NavBar
    Body
        Search
        Restaurant-Container
            Restaurant-Cards
    Footer
        Copyright
        Links
*/

const Header = () => {
    return (
        <div className="header">
            <div className="logo-container">
                <img className="logo" src="https://t4.ftcdn.net/jpg/01/10/15/23/360_F_110152388_1x3oP8JvC7FaD2qtSLVcP0tMIlKZTUVK.jpg"/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Contact Us</li>
                    <li>
                        <img className="cart" src="https://www.pngplay.com/wp-content/uploads/7/Cart-Logo-Background-PNG-Image.png"/></li>
                </ul>
            </div>
        </div>
    )
}

const RestaurantCard = (props) => {
    const { resData } = props
    const info = resData?.card?.card?.info;
    const {
        name,
        cloudinaryImageId,
        costForTwo,
        address,
        cuisines,
        avgRating,
        sla
    } = info;
    return (
        <div className="restaurant-card">
            <img className="res-logo" alt="res-logo" src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_264,h_288,c_fill/"+cloudinaryImageId} />
            <h3>{ name || "Unnamed Restaurant"}</h3>
            <h4>{ cuisines.join(", ") }</h4>
            <h4>⭐ {avgRating}</h4>
            <h4>₹ {costForTwo / 100} For Two</h4>
            {/* <h4>{ address }</h4> */}
            <h4>🕒 { sla.deliveryTime } min</h4>
        </div>
    )
}

const Body = () => {
    return (
        <div className="body">
            <div className="search">
                Search
            </div>
            <div className="restaurant-container">
                {restaurantList.cards.map((restaurant)=>(
                    <RestaurantCard key={restaurant.card.card.info.id } resData={restaurant}/> ))}
            </div>
        </div>
    )
}


const AppLayout = () => {
    return (
        <div>
            <Header />
            <Body/>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<AppLayout/>)