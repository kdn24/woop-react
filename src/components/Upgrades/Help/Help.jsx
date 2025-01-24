import React from "react";
import "./Help.css";

const Help = ({ setScreen }) => {
  function onExitClicked() {
    setScreen("");
  }

  return (
    <>
      <div id="help-overlay"></div>
      <div id="help-window">
        <button id="help-exit-button" onClick={onExitClicked}>
          Exit
        </button>
        <h1 id="help-label">Help</h1>
        <div id="help-body">
          <h2>What is Stacks?</h2>
          <p>
            Stacks is a game about making as much money as possible. The richer
            you are, the more money you make, but you could lose it all at any
            time {"(if you're dumb)."}
          </p>
          <h2>How do I start getting {"(fake)"} money?</h2>
          <p>
            If you're just starting out, a good idea would be to click the
            button that literally gives you free {"(fake)"} money. Now if you
            want to make {"(fake)"} money fast, the buttons that aren't labeled
            that have random logos on them, click the one that has a stack of 2
            green rectangles and on top a gray rectangle.
          </p>
          <p>
            To play this game, you will want to place a bet. To do that you can
            type your bet into the number input under the game, and from there,
            you can click the bet button.
          </p>
          <p>
            After betting, the game will start, and your goal is to try to
            multiply your money. You should start by clicking the bottom most
            step that should be labeled "1.1x". If it turns green, then that
            means you successfully multiplied your bet. Next you should click
            the step right above that one, and continue to do that. If you end
            up clicking a red step, whoopsiesss, you lost your entire bet.
            However, you can gain money by either making it to the top, or by
            cashing out your {"(fake)"} money before you lose it all by clicking
            the keep button underneath the game.
          </p>
          <p>
            If you continue this forever and ever, you will probably win more
            money.
          </p>
          <p>
            The betting system used in climb is used throughout the rest of the
            other games, and should be pretty self explanatory.
          </p>
          <h2>What are the probablities for me to win big?</h2>
          <p>idk</p>
          <h2>Can I use real money in this game?</h2>
          <p>no. that was a dumb question.</p>
        </div>
      </div>
    </>
  );
};

export default Help;
