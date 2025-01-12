import { useContext, useEffect, useState } from "react";
import { commaNumber, StatsContext, StatsDispatchContext } from "../../../App";

const itemWidth = 50;

const ItemCard = ({ item, addItem }) => {
  const [stats, statsDispatch] = [
    useContext(StatsContext),
    useContext(StatsDispatchContext),
  ];
  const [buttonStatus, setButtonStatus] = useState(true);

  function onBuyClicked() {
    // update score
    let score = stats.score;
    score -= item.price;
    statsDispatch({ type: "setScore", new: score });

    addItem(item.id);
  }

  useEffect(() => {
    if (stats.score < item.price) {
      setButtonStatus(true);
      return;
    }
    setButtonStatus(false);
  }, [stats]);

  return (
    <div className="item-card" style={buttonStatus ? { opacity: 0.2 } : {}}>
      <h2 className="item-name-label">{item.name}</h2>
      <h3 className="item-price-label">{`$${item.price.toLocaleString(
        "fullwide",
        { minimumFractionDigits: 2 }
      )}`}</h3>
      <img
        className="item-img"
        src={`/itemImages/${item.id}.png`}
        width={itemWidth}
        height={itemWidth * (item.height / item.width)}
        alt={item.name}
      />
      <button
        className="item-buy-button"
        onClick={onBuyClicked}
        disabled={buttonStatus}
      >
        Buy
      </button>
    </div>
  );
};

export default ItemCard;
