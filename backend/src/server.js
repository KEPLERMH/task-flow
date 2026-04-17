import express from "express";
import cors from 'cors'
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import userRouter from "./routes/user.routes.js";
import taskRouter from "./routes/task.routes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// middlewere
app.use(cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
}));

app.use(cookieParser());
app.use(express.json());

//routes
//---users
app.use("/auth", userRouter);

//---tasks
app.use("/tasks", taskRouter);

app.listen(PORT, () => console.log(`Server is run on port ${PORT}`));

