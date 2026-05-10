/**
 * ENTRY POINT — This is the first JavaScript file that runs for our React app.
 *
 * What happens here (in order):
 * 1. We import React's StrictMode (optional wrapper for extra checks in development).
 * 2. We import createRoot from "react-dom/client" — this is React 18+'s way to mount the app.
 * 3. We import our root component App from "./App.jsx".
 * 4. We tell React: "Find the HTML element with id='root' (see index.html) and render <App /> inside it."
 *
 * Why a separate main.jsx?
 * - Keeps "how we boot the app" in one small file.
 * - App.jsx can focus on the todo UI and logic.
 */

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";

// document.getElementById("root") returns the empty <div id="root"></div> from index.html.
// createRoot(...).render(...) replaces that div's content with our React tree starting at <App />.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* StrictMode does not change how your app looks. In development it runs extra checks
        (e.g. warns about unsafe lifecycles). It is removed in production builds. */}
    <App />
  </StrictMode>,
);
