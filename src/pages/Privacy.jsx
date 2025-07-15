import React from "react";
import "./Privacy.css";

const Privacy = () => {
  return (
    <div id="privacy-page">
      <h1>Privacy Policy</h1>
      <hr />
      <p>
        Your privacy is paramount to us. This Privacy Policy explains how we
        handle your information when you visit our website and play our fake
        money games. We want to be absolutely clear:{" "}
        <strong>
          we do not collect or store any personally identifiable information
          (PII) about you in any database.
        </strong>{" "}
        Our focus is solely on providing fun, risk-free entertainment.
      </p>

      <h2>Information Handling</h2>
      <ul>
        <li>
          <strong>Local Game Progress:</strong> To enhance your gaming
          experience and allow you to pick up where you left off, your game
          progress, scores, and fake money balances are stored directly in your
          web browser's local storage. This data is entirely on your device and
          is not transmitted to our servers or any external database. Clearing
          your browser's data (cookies, site data) will erase this local
          progress.
        </li>
        <li>
          <strong>No Database Storage:</strong> We explicitly do not use any
          databases to store user accounts, game progress, or any personal
          information. All game states and preferences are managed client-side
          in your browser.
        </li>
        <li>
          <strong>Anonymous Usage Tracking (Views Only):</strong> We may track
          anonymous, aggregated data related to website views (e.g., how many
          times a page is visited). This information is purely statistical and
          cannot be used to identify individual users. It helps us understand
          overall website popularity and performance, without collecting any
          personal details.
        </li>
        <li>
          <strong>No Personally Identifiable Information:</strong> We do not ask
          for, collect, or store any information that could directly identify
          you, such as your name, email address, physical address, or real
          financial details.
        </li>
      </ul>

      <h2>How We Use Information</h2>
      <p>
        The limited, anonymous information we gather (primarily website views)
        is used only to understand general website traffic and to ensure our
        services are running smoothly. Your local game progress is used solely
        by your browser to provide a continuous gaming experience for you.
      </p>

      <h2>Disclosure of Your Information</h2>
      <p>
        Since we do not collect personally identifiable information, there is no
        personal data to sell, trade, or transfer to outside parties. We do not
        share any information that could identify you.
      </p>

      <h2>Data Security</h2>
      <p>
        As we do not store your personal data on our servers, the primary
        security for your game progress relies on your own device and browser
        security. We implement standard web security practices for our website
        itself to protect against general threats.
      </p>

      <h2>Children's Privacy</h2>
      <p>
        Our website and games are intended for a general audience. We do not
        knowingly collect any personal information from children under the age
        of 13, as we do not collect PII from any user. If you believe any
        personal data has been inadvertently collected, please contact us.
      </p>

      <h2>Changes to This Privacy Policy</h2>
      <p>
        We may update this Privacy Policy from time to time to reflect changes
        in our practices or for other operational, legal, or regulatory reasons.
        We will notify you of any significant changes by posting the new Privacy
        Policy on this page. You are advised to review this Privacy Policy
        periodically for any changes. Changes to this Privacy Policy are
        effective when they are posted on this page.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy or our data
        practices, please feel free to reach out:
      </p>
      <p>
        <strong>Email:</strong>{" "}
        <a href="mailto:stackswoop123@gmail.com">stackswoop123@gmail.com</a>
      </p>
    </div>
  );
};

export default Privacy;
