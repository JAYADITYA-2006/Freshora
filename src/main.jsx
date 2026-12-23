

import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.jsx";
import store from "./store.js";

// Getting the root element from the index.html file and rendering our React application.
ReactDOM.createRoot(document.getElementById("root")).render(

  // Provider makes the Redux store available to all components in the application.
  <Provider store={store}>

    {/* Loading the main App component inside the Redux Provider. */}
    <App />

  </Provider>
);

