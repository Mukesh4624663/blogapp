import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import AuthRoute from "./routes/Auth.route.js";
import UserRoute from "./routes/User.route.js";
import CategoryRoute from "./routes/Category.route.js";
import BlogRoute from "./routes/Blog.route.js";
import CommentRouote from "./routes/Comment.route.js";
import BlogLikeRoute from "./routes/Bloglike.route.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cookieParser()); // when requesting api from frontend, we need to parse the cookies and to get that we need from backend  to use cookie-parser
app.use(express.json()); // from frontend we need to parse the json data and to get that we need from backend to use express.json()
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true })); // this is used to allow cross-origin requests from the frontend to the backend

// route setup
//auth route setup
app.use("/api/auth", AuthRoute);
// user route setup
app.use("/api/user", UserRoute);
app.use("/api/category", CategoryRoute);
app.use("/api/blog", BlogRoute);
app.use("/api/comment", CommentRouote);
app.use("/api/blog-like", BlogLikeRoute);

mongoose
  .connect(process.env.MONGOBD_CONN, { dbName: "yt-mern-blog" })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("Database Connection failed", err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal server error.";
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
  });
});
