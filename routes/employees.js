import express from "express";
const router = express.Router();
export default router;

import employees from "../db/employees.js";

router
  .route("/")
  .get((req, res) => {
    res.send(employees);
  })
  .post((req, res) => {
    if (!req.body) {
      return res.status(400).send("Request body is required");
    }
    const { name } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).send("Name is required");
    }

    const lastEmployee = employees[employees.length - 1];
    const id = lastEmployee ? lastEmployee.id + 1 : 1;

    const newEmployee = {
      id,
      name: name.trim(),
    };

    employees.push(newEmployee);
    res.status(201).send(newEmployee);
  });

router.get("/random", (req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.route("/:id").get((req, res) => {
  const { id } = req.params;
  const numId = Number(id);

  if (isNaN(numId)) {
    return res.status(400).send("ID must be a number");
  }

  const employee = employees.find((e) => e.id === numId);

  if (!employee) {
    return res.status(404).send("Employee not found");
  }

  res.send(employee);
});
