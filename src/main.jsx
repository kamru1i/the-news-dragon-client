import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./Routes/Routes";
import AuthProviders from "./AuthProviders/AuthProviders";
import { ThemeProvider } from "./Contexts/ThemeProvider";
import { BookmarksProvider } from "./Contexts/BookmarksProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <BookmarksProvider>
      <AuthProviders>
        <RouterProvider router={router}></RouterProvider>
      </AuthProviders>
    </BookmarksProvider>
  </ThemeProvider>
);
