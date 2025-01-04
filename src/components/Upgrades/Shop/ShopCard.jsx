import { useContext } from "react";
import { StatsContext, StatsDispatchContext } from "../../../App";

const ShopCard = ({ name, price, description, onBuy, disabled }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];

  return (
    <div id="shop-card-div" style={disabled ? { opacity: 0.3 } : {}}>
      <h2 id="thing-name-label">{name}</h2>
      <h3 id="thing-price-label">{`$${price}`}</h3>
      <p id="thing-description">{description}</p>
      <button
        id="thing-buy-button"
        onClick={onBuy}
        disabled={stats.score < price}
      >
        Buy
      </button>
    </div>
  );
};

export default ShopCard;
