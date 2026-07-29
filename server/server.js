import "dotenv/config";
import express from "express";
import cors from "cors";
import router from "../server/routes/route.js";
import connectDB from "../server/db.js";
import User from "../server/models/User.js";

connectDB();
const app = express();
const PORT = 8080;

app.use(express.json());
app.use(cors());

app.use(router);

app.get("/", (res, req) => {
  req.send("Hello from the server.");
});

app.listen(PORT, () => {
  console.log("Server started successfully.");
});
