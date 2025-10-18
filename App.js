import React from "react";
import ReactDOM from "react-dom/client"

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

const RestaurantCard = () => {
    return (
        <div className="restaurant-card">
            <img className="res-logo" alt="res-logo" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/RX_THUMBNAIL/IMAGES/VENDOR/2025/10/7/1b4ac334-8ff7-42f8-9a89-c018ec1ab25b_1045201.JPG"/>
            <h3>Meghana Foods</h3>
            <h4>North Indian, Chinese, Italian</h4>
            <h4>4.4 stars</h4>
            <h4>38 minutes</h4>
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
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
                <RestaurantCard/>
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