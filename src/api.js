/*
 * Mock reservation API for the Little Lemon capstone project.
 *
 * In a real application these functions would issue network requests to a
 * back-end service. For the purposes of the capstone they return deterministic,
 * synchronous data so the UI logic and unit tests remain fully self-contained.
 */

// The full pool of time slots the restaurant can offer on any given day.
const ALL_TIMES = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

/**
 * Returns the list of available reservation times for a given date.
 *
 * The default (and the value returned when no date is supplied) is the complete
 * list of starting time slots. To make the behaviour observable in the UI we
 * trim the first slot on weekends, simulating a date-dependent availability.
 *
 * @param {string} [date] - An ISO date string (e.g. "2026-06-04").
 * @returns {string[]} Array of available "HH:MM" time strings.
 */
export function fetchAPI(date) {
  if (!date) {
    return [...ALL_TIMES];
  }

  const parsed = new Date(date);
  // getDay(): 0 = Sunday, 6 = Saturday. Drop the earliest slot on weekends.
  const day = Number.isNaN(parsed.getTime()) ? 1 : parsed.getDay();
  const isWeekend = day === 0 || day === 6;

  return isWeekend ? ALL_TIMES.slice(1) : [...ALL_TIMES];
}

/**
 * Simulates submitting a reservation to the back end.
 *
 * @param {object} formData - The collected reservation form data.
 * @returns {boolean} true when the submission "succeeds".
 */
export function submitAPI(formData) {
  // A real implementation would POST formData and inspect the response.
  return Boolean(formData);
}
