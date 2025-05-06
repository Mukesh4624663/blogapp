import express from "express";
import {
  addBlog,
  deleteBlog,
  editBlog,
  getAllBlogs,
  getBlog,
  getBlogByCategory,
  getRelatedBlog,
  search,
  showAllBlog,
  updateBlog,
} from "../controllers/Blog.controller.js";
import upload from "../config/multer.js";
import { authenticate } from "../middleware/authenticate.js";
// import { authenticate } from "../middleware/authenticate.js";

const BlogRoute = express.Router();

BlogRoute.post("/add", upload.single("file"), authenticate, addBlog);
BlogRoute.get("/edit/:blogid", authenticate, editBlog);
BlogRoute.put(
  "/update/:blogid",
  upload.single("file"),
  authenticate,
  updateBlog
);
BlogRoute.delete("/delete/:blogid", authenticate, deleteBlog);
BlogRoute.get("/get-all",authenticate, showAllBlog);
BlogRoute.get("/blogs", getAllBlogs);

BlogRoute.get("/get-blog/:slug", getBlog);
// get related blog by category and blog slug
BlogRoute.get("/get-related-blog/:category/:blog", getRelatedBlog);
BlogRoute.get("/get-blog-by-category/:category", getBlogByCategory);
BlogRoute.get("/search", search);

export default BlogRoute;
