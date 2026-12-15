import express from "express";

const app = express();
const PORT = 4000;

app.use(express.json());

let employees = [
  { id: 1, name: "Rahul Sharma", employeeId: "EMP101", department: "IT", salary: 45000 },
  { id: 2, name: "Priya Verma", employeeId: "EMP102", department: "HR", salary: 40000 },
  { id: 3, name: "Aman Gupta", employeeId: "EMP103", department: "Finance", salary: 42000 }
];

function isValidEmployee(employee) {
  return employee &&
    employee.id !== undefined && employee.id !== null &&
    typeof employee.name === "string" && employee.name.trim() !== "" &&
    typeof employee.employeeId === "string" && employee.employeeId.trim() !== "" &&
    typeof employee.department === "string" && employee.department.trim() !== "" &&
    Number.isFinite(Number(employee.salary)) && Number(employee.salary) >= 0;
}

// GET: Retrieve all employees
app.get("/employees", (req, res) => {
  res.status(200).json(employees);
});

// GET: Retrieve one employee by ID
app.get("/employees/:id", (req, res) => {
  const employee = employees.find(item => String(item.id) === req.params.id);
  if (!employee) {
    return res.status(404).json({ message: "Employee not found." });
  }
  res.status(200).json(employee);
});

// POST: Add a new employee
app.post("/employees", (req, res) => {
  const newEmployee = req.body;

  if (!isValidEmployee(newEmployee)) {
    return res.status(400).json({
      message: "Invalid employee data. Required: id, name, employeeId, department and a non-negative salary."
    });
  }

  if (employees.some(item => String(item.id) === String(newEmployee.id))) {
    return res.status(409).json({ message: "An employee with this ID already exists." });
  }

  const employee = {
    id: newEmployee.id,
    name: newEmployee.name.trim(),
    employeeId: newEmployee.employeeId.trim(),
    department: newEmployee.department.trim(),
    salary: Number(newEmployee.salary)
  };

  employees.push(employee);
  res.status(201).json({
    message: "Employee added successfully",
    employee
  });
});

// PUT: Update an existing employee
app.put("/employees/:id", (req, res) => {
  const employeeIndex = employees.findIndex(
    item => String(item.id) === req.params.id
  );

  if (employeeIndex === -1) {
    return res.status(404).json({ message: "Employee not found." });
  }

  const updatedData = req.body;
  const currentEmployee = employees[employeeIndex];

  // Allow partial updates, while validating the resulting complete record.
  const updatedEmployee = {
    ...currentEmployee,
    ...updatedData,
    id: currentEmployee.id
  };

  if (!isValidEmployee(updatedEmployee)) {
    return res.status(400).json({
      message: "Invalid employee data. Check name, employeeId, department and salary."
    });
  }

  updatedEmployee.name = updatedEmployee.name.trim();
  updatedEmployee.employeeId = updatedEmployee.employeeId.trim();
  updatedEmployee.department = updatedEmployee.department.trim();
  updatedEmployee.salary = Number(updatedEmployee.salary);

  employees[employeeIndex] = updatedEmployee;
  res.status(200).json({
    message: "Employee updated successfully",
    employee: updatedEmployee
  });
});

// DELETE: Delete an employee
app.delete("/employees/:id", (req, res) => {
  const employeeIndex = employees.findIndex(
    item => String(item.id) === req.params.id
  );

  if (employeeIndex === -1) {
    return res.status(404).json({ message: "Employee not found." });
  }

  const deletedEmployee = employees.splice(employeeIndex, 1)[0];
  res.status(200).json({
    message: "Employee deleted successfully",
    employee: deletedEmployee
  });
});

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({ message: "Route not found." });
});

// Handle malformed JSON and other request errors
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ message: "Invalid JSON request body." });
  }
  console.error(error);
  res.status(500).json({ message: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Express Server running at http://localhost:${PORT}`);
});
