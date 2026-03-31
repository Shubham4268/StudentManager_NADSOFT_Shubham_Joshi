import express, { json } from "express";
import cors from "cors";
// import morgan from "morgan";

import studentRoutes from "./modules/student/student.routes.js";
import marksRoutes from "./modules/marks/marks.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(json());
// app.use(morgan("dev"));

app.use("/students", studentRoutes);
app.use("/marks", marksRoutes);

app.use(errorMiddleware);

export default app;