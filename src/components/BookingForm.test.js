import React from "react";
import { render, screen } from "@testing-library/react";
import BookingForm from "./BookingForm";
import { initializeTimes, updateTimes } from "./Main";

describe("BookingForm component", () => {
  // Test 1: Static heading renders.
  test('renders the static "Reserve a Table" heading', () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatch={() => {}}
        submitForm={() => {}}
      />
    );

    const heading = screen.getByText("Reserve a Table");
    expect(heading).toBeInTheDocument();
  });

  // Bonus: each available time is rendered as a selectable option.
  test("renders an option for each available time", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00", "19:00"]}
        dispatch={() => {}}
        submitForm={() => {}}
      />
    );

    expect(screen.getByRole("option", { name: "17:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "18:00" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "19:00" })).toBeInTheDocument();
  });
});

describe("initializeTimes", () => {
  // Test 2: Initializer returns the correct non-empty default array.
  test("returns the correct initial non-empty array of time slots", () => {
    const times = initializeTimes();

    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    expect(times).toEqual([
      "17:00",
      "18:00",
      "19:00",
      "20:00",
      "21:00",
      "22:00",
    ]);
  });
});

describe("updateTimes reducer", () => {
  // Test 3: Reducer updates state for a valid UPDATE_TIMES action.
  test("returns a valid non-empty times array for an UPDATE_TIMES action", () => {
    const initialState = initializeTimes();
    const action = { type: "UPDATE_TIMES", payload: "2026-06-04" };

    const newState = updateTimes(initialState, action);

    expect(Array.isArray(newState)).toBe(true);
    expect(newState.length).toBeGreaterThan(0);
  });

  test("returns the current state unchanged for an unknown action", () => {
    const initialState = initializeTimes();
    const newState = updateTimes(initialState, { type: "UNKNOWN_ACTION" });

    expect(newState).toEqual(initialState);
  });
});
