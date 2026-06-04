# 🍋 Little Lemon — Table Reservation Web App

A responsive, accessible table-reservation single-page application built for the
**Meta Front-End Developer Capstone Project**. The app lets guests of the
Little Lemon Mediterranean restaurant book a table by choosing a date, an
available time slot, a party size, and the occasion — with full client-side
validation and screen-reader support.

---

## ✨ Implemented Capstone Features

- **Responsiveness**
  - Mobile-first layout that scales fluidly across desktop, tablet, and mobile
    breakpoints using CSS Flexbox and Grid.
  - Dedicated media queries at `768px` (tablet) and `480px` (mobile).

- **UX / UI Design & Form Validation**
  - Booking form with date, time, guest-count, and occasion fields.
  - Real-time, on-blur, and on-submit validation driving a local `errors` state.
  - Submit button is disabled until the form is valid; friendly success
    confirmation on submission.
  - Styling faithful to the official Little Lemon brand style guide
    (Dark Green `#495E57`, Lemon Yellow `#F4CE14`).

- **Component Logic with `useReducer`**
  - Available reservation times are managed by a `useReducer` store in `Main.js`.
  - `initializeTimes()` seeds the state from the mock `fetchAPI()`.
  - The `updateTimes` reducer recomputes availability on every `UPDATE_TIMES`
    dispatch when the selected date changes.

- **Unit Testing Coverage**
  - Jest + React Testing Library tests covering the static heading render,
    the `initializeTimes` initializer, and the `updateTimes` reducer.

- **Accessibility (ARIA) Mappings**
  - Semantic landmarks: `<header>`, `<nav>`, `<main>`, `<footer>`.
  - `aria-label` on the form, `aria-required`, `aria-invalid`, and
    `aria-describedby` wiring each field to its error message.
  - Inline error text exposed via `role="alert"` for assistive technologies.

---

## 🗂️ Project Structure

```
META-CAPSTONE-PROJECT/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── BookingForm.js
│   │   ├── BookingForm.css
│   │   ├── BookingForm.test.js
│   │   ├── Main.js
│   │   └── Main.css
│   ├── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   ├── index.css
│   └── setupTests.js
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 Getting Started

Follow these steps in your terminal to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/little-lemon-capstone.git
cd little-lemon-capstone
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the app locally

```bash
npm start
```

This launches the development server and opens
[http://localhost:3000](http://localhost:3000) in your browser. The page
reloads automatically on edits.

### 4. Run the test suite

```bash
npm test
```

This runs Jest in watch mode. Press `a` to run all tests, or `q` to quit.
To run the tests once (e.g. in CI) without watch mode:

```bash
CI=true npm test
```

### 5. Create a production build (optional)

```bash
npm run build
```

The optimized, minified bundle is emitted to the `build/` directory, ready to
deploy.

---

## 🛠️ Tech Stack

- **React 18** (Create React App)
- **JavaScript (ES6+)**
- **CSS3** (Flexbox & Grid)
- **Jest** & **React Testing Library**

---

## 📄 License

Released for educational purposes as part of the Meta Front-End Developer
Professional Certificate Capstone.
