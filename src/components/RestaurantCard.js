import { CDN_URL } from '../utils/constant'

const RestaurantCard = (props) => {
    const { resData } = props
    const info = resData?.card?.card?.info;
    const {
        name,
        cloudinaryImageId,
        costForTwo,
        // address,
        cuisines,
        avgRating,
        sla
    } = info;
    return (
        <div className="restaurant-card">
            <img className="res-logo" alt="res-logo" src={CDN_URL+cloudinaryImageId} />
            <h3>{ name || "Unnamed Restaurant"}</h3>
            <h4>{ cuisines.join(", ") }</h4>
            <h4>⭐ {avgRating}</h4>
            <h4>₹ {costForTwo / 100} For Two</h4>
            {/* <h4>{ address }</h4> */}
            <h4>🕒 { sla.deliveryTime } min</h4>
        </div>
    )
}

export default RestaurantCard;