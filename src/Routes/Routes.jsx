import React, { Suspense, lazy } from "react";
import { Navigate, createBrowserRouter } from "react-router-dom";
import Main from "../Layouts/Main";
import NewsLayout from "../Layouts/NewsLayout";
import LoginLayout from "../Layouts/LoginLayout";
import PrivateRoute from "./PrivateRoute";
import ErrorPage from "../Pages/Shared/ErrorPage/ErrorPage";
import PageLoader from "../Pages/Shared/PageLoader/PageLoader";
import { fetchCategoryNews, fetchNewsById } from "../config/api";

const Category = lazy(() => import("../Pages/Home/Category/Category"));
const News = lazy(() => import("../Pages/News/News"));
const Login = lazy(() => import("../Pages/Login/Login/Login"));
const Register = lazy(() => import("../Pages/Login/Register/Register"));
const Terms = lazy(() => import("../Pages/Shared/Terms/Terms"));
const About = lazy(() => import("../Pages/Shared/About/About"));
const Career = lazy(() => import("../Pages/Shared/Career/Career"));
const Bookmarks = lazy(() => import("../Pages/Bookmarks/Bookmarks"));

const withSuspense = (Component) => (
  <Suspense fallback={<PageLoader />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <LoginLayout></LoginLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Navigate to="/category/0"></Navigate>,
      },
      {
        path: "/login",
        element: withSuspense(Login),
      },
      {
        path: "/register",
        element: withSuspense(Register),
      },
      {
        path: "/terms",
        element: withSuspense(Terms),
      },
      {
        path: "/about",
        element: withSuspense(About),
      },
      {
        path: "/career",
        element: withSuspense(Career),
      },
    ],
  },
  {
    path: "/category",
    element: <Main></Main>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: ":id",
        element: withSuspense(Category),
        loader: ({ params }) =>
          fetchCategoryNews(params.id, { page: 1, limit: 6 }),
      },
    ],
  },
  {
    path: "/bookmarks",
    element: <Main></Main>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        element: withSuspense(Bookmarks),
      },
    ],
  },
  {
    path: "/news",
    element: <NewsLayout></NewsLayout>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: ":id",
        element: <PrivateRoute>{withSuspense(News)}</PrivateRoute>,
        loader: ({ params }) => fetchNewsById(params.id),
      },
    ],
  },
]);

export default router;
