import { useContext } from "react";
import { StatsContext, StatsDispatchContext } from "../../../App";

const ShopCard = ({ name, price, description, onBuy, disabled }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  return (
    <div
      id="shop-card-div"
      style={
        disabled
          ? { opacity: 0.2 }
          : stats.score < price
          ? { opacity: 0.65 }
          : {}
      }
    >
      <h2 id="thing-name-label">{name}</h2>
      <h3 id="thing-price-label">{`$${price.toLocaleString("fullwide")}`}</h3>
      <p id="thing-description">{description}</p>
      <button
        id="thing-buy-button"
        onClick={onBuy}
        disabled={stats.score < price || disabled}
      >
        Buy
      </button>
    </div>
  );
};

export default ShopCard;
