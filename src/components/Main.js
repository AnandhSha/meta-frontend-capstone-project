import React, { useReducer } from "react";
import BookingForm from "./BookingForm";
import { fetchAPI, submitAPI } from "../api";
import "./Main.css";

/**
 * Reducer that manages the list of available reservation times.
 *
 * Exported standalone so it can be unit-tested in isolation (a capstone
 * grading requirement) without needing to mount a component.
 *
 * @param {string[]} state  - Current available times.
 * @param {{type: string, payload?: string}} action - Dispatched action.
 * @returns {string[]} The next available-times state.
 */
export function updateTimes(state, action) {
  switch (action.type) {
    case "UPDATE_TIMES":
      // Recompute availability for the newly selected date.
      return fetchAPI(action.payload);
    default:
      return state;
  }
}

/**
 * Lazy initializer for the reducer. Seeds the state with the default set of
 * time slots returned by the mock API.
 *
 * @returns {string[]} Initial array of available time slots.
 */
export function initializeTimes() {
  return fetchAPI();
}

function Main() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes
  );

  /**
   * Receives validated form data from BookingForm, submits it through the mock
   * API and gives the user clear, friendly feedback on the result.
   *
   * @param {object} formData - The collected reservation details.
   * @returns {boolean} Whether the submission succeeded.
   */
  const submitForm = (formData) => {
    const success = submitAPI(formData);

    if (success) {
      window.alert(
        `Thank you, your table is booked!\n\n` +
          `Date: ${formData.date}\n` +
          `Time: ${formData.time}\n` +
          `Guests: ${formData.guests}\n` +
          `Occasion: ${formData.occasion}`
      );
    } else {
      window.alert(
        "Sorry, something went wrong with your reservation. Please try again."
      );
    }

    return success;
  };

  return (
    <main className="main">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-content">
          <h1 id="hero-heading">Little Lemon</h1>
          <h2 className="hero-subtitle">Chicago</h2>
          <p className="hero-text">
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist. Reserve your table
            below and join us for an unforgettable meal.
          </p>
        </div>
      </section>

      <section className="booking-section" aria-labelledby="booking-heading">
        <BookingForm
          availableTimes={availableTimes}
          dispatch={dispatch}
          submitForm={submitForm}
        />
      </section>
    </main>
  );
}

export default Main;
