import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import {
  RouteAddCategory,
  RouteBlog,
  RouteBlogAdd,
  RouteBlogByCategory,
  RouteBlogDetails,
  RouteBlogEdit,
  RouteCategoryDetails,
  RouteCommentDetails,
  RouteEditCategory,
  RouteIndex,
  RouteProfile,
  RouteSearch,
  RouteSignIn,
  RouteSignUp,
  RouteUser,
} from "./helper/RouteName";
import Index from "./components/pages/Index";
import SignIn from "./components/pages/SignIn";
import SignUp from "./components/pages/SignUp";
import Profile from "./components/pages/Profile";
import AddCategory from "./components/pages/Category/AddCategory";
import CategoryDetails from "./components/pages/Category/CategoryDetails";
import EditCategory from "./components/pages/Category/EditCategory";
import BlogDetails from "./components/pages/Blog/BlogDetails";
import AddBlog from "./components/pages/Blog/AddBlog";
import EditBlog from "./components/pages/Blog/EditBlog";
import SingleBlogDetails from "./components/pages/SingleBlogDetails";
import BlogByCategory from "./components/pages/Blog/BlogByCategory";
import SearchResult from "./components/pages/SearchResult";
import Comments from "./components/pages/Comments";
import User from "./components/pages/User";
import AuthRouteProtechtion from "./components/AuthRouteProtection";
import OnlyAdminAllowed from "./components/OnlyAdminAllowed";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={RouteIndex} element={<Layout />}>
          <Route index element={<Index />} />

          <Route element={<AuthRouteProtechtion />}>
            <Route path={RouteProfile} element={<Profile />} />
            <Route path={RouteBlogAdd} element={<AddBlog />} />
            <Route path={RouteBlog} element={<BlogDetails />} />
            <Route path={RouteBlogEdit()} element={<EditBlog />} />
            <Route path={RouteCommentDetails} element={<Comments />} />
          </Route>

          <Route element={<OnlyAdminAllowed />}>
            <Route path={RouteAddCategory} element={<AddCategory />} />
            <Route path={RouteCategoryDetails} element={<CategoryDetails />} />
            <Route path={RouteEditCategory()} element={<EditCategory />} />
            <Route path={RouteUser} element={<User />} />
          </Route>

          {/* blog route */}

          <Route path={RouteBlogDetails()} element={<SingleBlogDetails />} />

          {/* blog by category */}
          <Route path={RouteBlogByCategory()} element={<BlogByCategory />} />
          {/* search route */}
          <Route path={RouteSearch()} element={<SearchResult />} />
        </Route>

        <Route path={RouteSignIn} element={<SignIn />} />
        <Route path={RouteSignUp} element={<SignUp />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
