import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;

const employees = [
  { id: 1, name: "Rahul Sharma", employeeId: "EMP101", department: "IT", salary: 45000 },
  { id: 2, name: "Priya Verma", employeeId: "EMP102", department: "HR", salary: 40000 },
  { id: 3, name: "Aman Gupta", employeeId: "EMP103", department: "Finance", salary: 42000 }
];

function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data, null, 2));
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", chunk => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error("Request body is too large."));
        req.destroy();
      }
    });
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error("Invalid JSON request body."));
      }
    });
    req.on("error", reject);
  });
}

function isValidEmployee(employee) {
  return employee &&
    employee.id !== undefined && employee.id !== null &&
    typeof employee.name === "string" && employee.name.trim() !== "" &&
    typeof employee.employeeId === "string" && employee.employeeId.trim() !== "" &&
    typeof employee.department === "string" && employee.department.trim() !== "" &&
    Number.isFinite(Number(employee.salary)) && Number(employee.salary) >= 0;
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = requestUrl.pathname;

  if (req.method === "GET" && pathname === "/") {
    const homePath = path.join(__dirname, "public", "index.html");
    fs.readFile(homePath, "utf8", (error, html) => {
      if (error) {
        sendJSON(res, 500, { message: "Unable to load the home page." });
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
    });
    return;
  }

  if (req.method === "GET" && pathname === "/employees") {
    sendJSON(res, 200, employees);
    return;
  }

  if (req.method === "GET" && pathname === "/about") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <!DOCTYPE html>
      <html lang="en">
      <head><meta charset="UTF-8"><title>About</title></head>
      <body>
        <h1>About Employee Management</h1>
        <p>This application demonstrates Node.js HTTP routing, JSON handling and the FS module.</p>
        <p>HTTP server runs on port ${PORT}.</p>
      </body>
      </html>
    `);
    return;
  }

  if (req.method === "POST" && pathname === "/add-employee") {
    try {
      const newEmployee = await readRequestBody(req);
      if (!isValidEmployee(newEmployee)) {
        sendJSON(res, 400, {
          message: "Invalid employee data. Required: id, name, employeeId, department and a non-negative salary."
        });
        return;
      }
      if (employees.some(employee => String(employee.id) === String(newEmployee.id))) {
        sendJSON(res, 409, { message: "An employee with this ID already exists." });
        return;
      }
      employees.push({
        id: newEmployee.id,
        name: newEmployee.name.trim(),
        employeeId: newEmployee.employeeId.trim(),
        department: newEmployee.department.trim(),
        salary: Number(newEmployee.salary)
      });
      sendJSON(res, 201, {
        message: "Employee added successfully",
        employee: employees[employees.length - 1]
      });
    } catch (error) {
      sendJSON(res, 400, { message: error.message || "Invalid request." });
    }
    return;
  }

  sendJSON(res, 404, { message: "Route not found." });
});

server.listen(PORT, () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);
});
