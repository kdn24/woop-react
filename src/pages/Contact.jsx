import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div id="contact-page">
      <h1>Contact Us</h1>
      <hr />
      <p>
        Got a question about one of our thrilling fake money games? Running into
        a glitch, or just want to share some feedback about your experience?
        We'd love to hear from you!
      </p>
      <p>
        Our team is dedicated to making sure your time with our games is as fun
        and seamless as possible. While we don't handle real money, we take your
        enjoyment and any technical issues seriously.
      </p>

      <div id="contact-info">
        <p>The best way to reach us is by email:</p>
        <p>
          <strong>Email:</strong>{" "}
          <a href="mailto:stackswoop123@gmail.com">stackswoop123@gmail.com</a>
        </p>
        <p>
          We do our best to respond to all inquiries within 24-48 business
          hours.
        </p>
        <p>
          Thanks for being a part of our community and for helping us make
          boredom a thing of the past!
        </p>
      </div>
    </div>
  );
};

export default Contact;
