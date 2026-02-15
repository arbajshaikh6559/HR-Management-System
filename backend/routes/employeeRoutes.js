const express = require("express");
const router = express.Router();
const Employee = require("../models/Employee");

// GET ALL EMPLOYEES
router.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
