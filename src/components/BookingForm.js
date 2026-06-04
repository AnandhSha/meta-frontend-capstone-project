import React, { useState } from "react";
import "./BookingForm.css";

const OCCASIONS = ["Birthday", "Anniversary", "Engagement"];

/**
 * Validates a single field and returns an error message, or an empty string
 * when the value is valid. Centralised so both blur-validation and submit-time
 * validation share identical rules.
 *
 * @param {string} name  - The field name.
 * @param {string} value - The current field value.
 * @returns {string} The error message ("" when valid).
 */
function validateField(name, value) {
  switch (name) {
    case "date":
      if (!value) return "Please choose a reservation date.";
      return "";
    case "time":
      if (!value) return "Please select a time.";
      return "";
    case "guests": {
      if (value === "" || value === null || value === undefined) {
        return "Please enter the number of guests.";
      }
      const guests = Number(value);
      if (Number.isNaN(guests)) return "Number of guests must be a number.";
      if (guests < 1) return "At least 1 guest is required.";
      if (guests > 10) return "A maximum of 10 guests is allowed.";
      return "";
    }
    case "occasion":
      if (!value) return "Please select an occasion.";
      return "";
    default:
      return "";
  }
}

function BookingForm({ availableTimes = [], dispatch, submitForm }) {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "1",
    occasion: "",
  });

  const [errors, setErrors] = useState({
    date: "",
    time: "",
    guests: "",
    occasion: "",
  });

  // Handles the date field specifically so we can dispatch a recalculation of
  // the available times whenever the chosen date changes.
  const handleDateChange = (event) => {
    const { value } = event.target;
    setFormData((prev) => ({ ...prev, date: value }));
    setErrors((prev) => ({ ...prev, date: validateField("date", value) }));

    if (dispatch) {
      dispatch({ type: "UPDATE_TIMES", payload: value });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  // The form is valid only when every field passes validation.
  const isFormValid = () =>
    Object.keys(formData).every(
      (field) => validateField(field, formData[field]) === ""
    );

  const handleSubmit = (event) => {
    event.preventDefault();

    // Re-validate every field at submit time so nothing slips through.
    const nextErrors = {
      date: validateField("date", formData.date),
      time: validateField("time", formData.time),
      guests: validateField("guests", formData.guests),
      occasion: validateField("occasion", formData.occasion),
    };
    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some((message) => message !== "");
    if (hasError) {
      return;
    }

    if (submitForm) {
      submitForm(formData);
    }
  };

  return (
    <form
      className="booking-form"
      onSubmit={handleSubmit}
      aria-label="Table reservation booking form"
      noValidate
    >
      <h2 id="booking-heading" className="booking-form__title">
        Reserve a Table
      </h2>

      {/* ----- Date ----- */}
      <div className="form-group">
        <label htmlFor="res-date">Choose date</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={formData.date}
          onChange={handleDateChange}
          onBlur={handleBlur}
          required
          aria-required="true"
          aria-invalid={errors.date ? "true" : "false"}
          aria-describedby={errors.date ? "date-error" : undefined}
        />
        {errors.date && (
          <span id="date-error" className="error-message" role="alert">
            {errors.date}
          </span>
        )}
      </div>

      {/* ----- Time ----- */}
      <div className="form-group">
        <label htmlFor="res-time">Choose time</label>
        <select
          id="res-time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-required="true"
          aria-invalid={errors.time ? "true" : "false"}
          aria-describedby={errors.time ? "time-error" : undefined}
        >
          <option value="">-- Select a time --</option>
          {availableTimes.map((time) => (
            <option key={time} value={time}>
              {time}
            </option>
          ))}
        </select>
        {errors.time && (
          <span id="time-error" className="error-message" role="alert">
            {errors.time}
          </span>
        )}
      </div>

      {/* ----- Number of guests ----- */}
      <div className="form-group">
        <label htmlFor="res-guests">Number of guests</label>
        <input
          type="number"
          id="res-guests"
          name="guests"
          min="1"
          max="10"
          value={formData.guests}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-required="true"
          aria-invalid={errors.guests ? "true" : "false"}
          aria-describedby={errors.guests ? "guests-error" : undefined}
        />
        {errors.guests && (
          <span id="guests-error" className="error-message" role="alert">
            {errors.guests}
          </span>
        )}
      </div>

      {/* ----- Occasion ----- */}
      <div className="form-group">
        <label htmlFor="res-occasion">Occasion</label>
        <select
          id="res-occasion"
          name="occasion"
          value={formData.occasion}
          onChange={handleChange}
          onBlur={handleBlur}
          required
          aria-required="true"
          aria-invalid={errors.occasion ? "true" : "false"}
          aria-describedby={errors.occasion ? "occasion-error" : undefined}
        >
          <option value="">-- Select an occasion --</option>
          {OCCASIONS.map((occasion) => (
            <option key={occasion} value={occasion}>
              {occasion}
            </option>
          ))}
        </select>
        {errors.occasion && (
          <span id="occasion-error" className="error-message" role="alert">
            {errors.occasion}
          </span>
        )}
      </div>

      <button
        type="submit"
        className="submit-button"
        disabled={!isFormValid()}
        aria-label="Confirm your reservation"
      >
        Make Your Reservation
      </button>
    </form>
  );
}

export default BookingForm;
