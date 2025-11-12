import express from "express";
const app = express();
export default app;

app.use(express.json());

import employeesRouter from "./routes/employees.js";

app.route("/").get((req, res) => {
  res.send("Hello employees!");
});

app.use("/employees", employeesRouter);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Something went wrong!");
});
