import { useState, useEffect } from "react";

const Card = ({ idx, cardValues, holder, status, flipped }) => {
  const [value, setValue] = useState(cardValues[0]);
  const [isFlipped, setIsFlipped] = useState(idx <= 1 ? flipped : "flipped");

  // Make all T's 10's
  useEffect(() => {
    let new_value = cardValues[0];
    new_value = new_value == "T" ? "10" : new_value;
    setValue(new_value);
  }, [cardValues]);

  // If first or second card, flip instantly
  useEffect(() => {
    if (idx <= 1) {
      setIsFlipped(flipped);
    }
  }, [flipped]);

  // If not first or second card, flip after 50 ms
  useEffect(() => {
    if (idx > 1) {
      setIsFlipped("flipped");
      setTimeout(() => {
        setIsFlipped("");
      }, 50);
    }
  }, []);

  return (
    <div className={`card ${holder} ${status} ${isFlipped}`}>
      <div className="inner">
        <div className="front">
          <img
            id="card-img"
            src="https://images.squarespace-cdn.com/content/v1/5b0dd7581aef1d319395b854/ee6cd251-4788-44cd-8852-9901875c6ca4/Untitled.jpg"
            alt="grant"
          />
        </div>
        <div className={`back ${holder} ${status} ${isFlipped}`}>
          <h1>{flipped === "" ? value : ""}</h1>
        </div>
      </div>
    </div>
  );
};

export default Card;
