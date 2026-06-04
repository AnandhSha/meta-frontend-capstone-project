import React from "react";
import Main from "./components/Main";
import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header__inner">
          <a className="app-logo" href="#home" aria-label="Little Lemon home">
            🍋 Little Lemon
          </a>

          <nav className="app-nav" aria-label="Primary navigation">
            <ul className="app-nav__list">
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#menu">Menu</a>
              </li>
              <li>
                <a href="#reservations">Reservations</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <Main />

      <footer className="app-footer">
        <div className="app-footer__inner">
          <p className="app-footer__brand">Little Lemon</p>
          <p>123 Maple Street, Chicago, IL</p>
          <p>
            <a href="tel:+13125550199">(312) 555-0199</a> &middot;{" "}
            <a href="mailto:hello@littlelemon.com">hello@littlelemon.com</a>
          </p>
          <p className="app-footer__copy">
            &copy; 2026 Little Lemon. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
