import React from "react";
import "./About.css";

const About = () => {
  return (
    <div id="about-page">
      <h1>About Us</h1>
      <hr />
      <p>
        At our core, we believe that boredom is a formidable foe, and we're here
        to conquer it with a jolt of excitement! We've crafted a world where the
        stakes are high, the thrills are real, and the only thing you stand to
        lose is your boredom – all without ever touching real money. Our goal is
        simple: to provide an addictively fun progression through high-stakes
        games that will keep you entertained for hours on end. Get ready to dive
        into a universe of exhilarating challenges and watch your fake fortune
        grow!
      </p>

      <h2>Our Games</h2>
      <hr />

      <div id="game-section">
        <h3>Climb</h3>
        <p>
          How high can you go? In **Climb**, you'll see a stack of five buttons.
          You'll place your fake money bet, then strategically click the buttons
          one by one from bottom to top. Each successful click advances you to
          the next level and significantly increases your multiplier, turning a
          small bet into a potentially huge win. But beware! With every step up,
          the chance of a button turning red also increases, meaning a single
          misstep could cause you to lose everything. It's a game of nerve and
          calculated risk – how far will you dare to climb?
        </p>
      </div>

      <div id="game-section">
        <h3>Mines</h3>
        <p>
          Test your luck and strategy in **Mines**! You'll face a 5x5 grid of
          squares. Before you begin, you get to choose how many bombs are
          secretly hidden throughout the grid, allowing you to control the risk
          versus reward. Your objective is to click as many tiles as you can
          without hitting a bomb. Every safe click reveals a clear square and
          increases your payout, but one wrong move and it's game over, clearing
          your current winnings. Can you uncover the riches without detonating a
          bomb?
        </p>
      </div>

      <div id="game-section">
        <h3>Blackjack</h3>
        <p>
          The classic card game gets a high-stakes makeover in our **Blackjack**
          tables. Go head-to-head with the dealer, aiming to get your card total
          as close to 21 as possible without going over. Decide whether to "hit"
          for another card or "stand" to keep your current hand. Hit a perfect
          21 with your first two cards for a **Blackjack** and a higher
          multiplier, leading to even bigger fake payouts. Will you hit, stand,
          double down, or split your way to fake riches and become a blackjack
          legend?
        </p>
      </div>

      <div id="game-section">
        <h3>Plinko</h3>
        <p>
          Drop in and win big with **Plinko**! You'll drop balls, each
          representing a portion of your chosen fake money bet, into a field of
          pegs. Watch as the balls bounce and weave unpredictably down the
          board, influenced by the physics of the pegs, eventually landing in
          various slots at the bottom. The farther the slots are from the
          center, the higher the multipliers, offering massive payouts for a
          lucky bounce. It's a game of pure chance and delightful anticipation
          as you watch your ball tumble towards fortune!
        </p>
      </div>

      <div id="game-section">
        <h3>Hilo</h3>
        <p>
          Can you predict the future? In **Hilo**, you'll start with a single
          playing card displayed on the screen. Your task is to guess if the
          next card drawn from the deck will be **higher or lower** than the one
          currently shown. Guess correctly, and your fake money multiplies,
          allowing you to continue your streak or cash out your winnings. Guess
          wrong, and you lose your current bet. It's a simple yet addicting game
          of chance, intuition, and knowing when to push your luck!
        </p>
      </div>
    </div>
  );
};

export default About;
