# MT1-LABEXAM — Employee Management Web Application

Full Stack Development lab solution using Node.js, the built-in HTTP and FS modules, and Express.js. Employee data is stored in JavaScript arrays; no database is used.

## Project structure

```text
MT1-LABEXAM/
├── package.json
├── .gitignore
├── README.md
├── httpServer.js
├── expressApp.js
├── public/
│   └── index.html
└── screenshots/
    └── README.md
```

## Requirements

- Node.js (LTS version recommended)
- npm
- Postman (for testing the REST API)

## Installation

Open a terminal in the project folder and run:

```bash
npm install
```

This installs Express.js and creates `node_modules/`. The `node_modules/` folder is intentionally excluded from Git by `.gitignore`.

## Part A — Node.js HTTP and FS modules

Start the HTTP server:

```bash
node httpServer.js
```

Expected terminal message:

```text
HTTP Server running at http://localhost:3000
```

Open these URLs in a browser:

| Method | URL | Expected result |
|---|---|---|
| GET | `http://localhost:3000/` | Welcome page loaded from `public/index.html` using `fs.readFile()` |
| GET | `http://localhost:3000/employees` | All employee records as JSON |
| GET | `http://localhost:3000/about` | Application information |
| POST | `http://localhost:3000/add-employee` | Adds an employee to the in-memory array |

### Test POST /add-employee

Use Postman:

- Method: `POST`
- URL: `http://localhost:3000/add-employee`
- Body → raw → JSON

```json
{
  "id": 4,
  "name": "Amit Kumar",
  "employeeId": "EMP104",
  "department": "HR",
  "salary": 38000
}
```

A successful request returns status `201` and a JSON success message. Required fields are `id`, `name`, `employeeId`, `department`, and `salary`.

## Part B — Express.js CRUD REST API

Open a **second terminal** and start the Express server:

```bash
node expressApp.js
```

Expected terminal message:

```text
Express Server running at http://localhost:4000
```

### API endpoints

| Method | Endpoint | Function |
|---|---|---|
| GET | `http://localhost:4000/employees` | Retrieve all employees |
| GET | `http://localhost:4000/employees/1` | Retrieve employee with ID 1 |
| POST | `http://localhost:4000/employees` | Add a new employee |
| PUT | `http://localhost:4000/employees/1` | Update employee with ID 1 |
| DELETE | `http://localhost:4000/employees/1` | Delete employee with ID 1 |

### Sample JSON body for POST

Postman → Body → raw → JSON:

```json
{
  "id": 4,
  "name": "Amit Kumar",
  "employeeId": "EMP104",
  "department": "HR",
  "salary": 38000
}
```

Expected: status `201`, with `"message": "Employee added successfully"` and the created employee.

### Sample JSON body for PUT

- Method: `PUT`
- URL: `http://localhost:4000/employees/1`
- Body → raw → JSON

```json
{
  "name": "Rahul Sharma Updated",
  "department": "Development",
  "salary": 50000
}
```

Expected: status `200` and the updated employee. PUT accepts the fields being changed and retains other existing fields.

### DELETE

- Method: `DELETE`
- URL: `http://localhost:4000/employees/1`

Expected: status `200` and a success message with the deleted employee.

### Useful status codes

| Status | Meaning |
|---|---|
| 200 | Request successful |
| 201 | Employee created |
| 400 | Invalid request / invalid JSON |
| 404 | Route or employee not found |
| 409 | Employee ID already exists |
| 500 | Internal server error |

> **Important:** Both servers keep records in separate in-memory arrays. Data is reset to the sample records whenever the relevant server is restarted. No database or permanent file storage is used.

## GitHub submission

Create a GitHub repository named exactly `MT1-LABEXAM`. In the terminal, from this project folder:

```bash
git init
git add .
git commit -m "Initial project setup"

git add httpServer.js public/index.html
git commit -m "Implement Node HTTP server and static file serving"

git add expressApp.js
git commit -m "Implement employee CRUD REST API using Express"

git add package.json README.md .gitignore screenshots
git commit -m "Add project documentation and submission structure"

git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/MT1-LABEXAM.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. If you already created the initial commit, do not repeat `git init`; continue with the remaining commits.

## Submission screenshot checklist

Capture your own screenshots after running and testing the project:

1. HTTP server terminal showing the port 3000 start message.
2. Browser showing the home page served from the `public` folder.
3. Browser showing `/employees` JSON response.
4. Express server terminal showing the port 4000 start message.
5. Postman GET all employees.
6. Postman GET employee by ID.
7. Postman POST employee creation.
8. Postman PUT employee update.
9. Postman DELETE employee.

Save the screenshots in the `screenshots/` folder before final submission. Do not submit placeholder screenshots.

## Notes

- Part A uses Node.js `http` and `fs`; it does not use Express.
- Part B uses Express.js and `express.json()` middleware.
- The two servers run independently on ports 3000 and 4000.
- The project follows the employee object fields specified in the lab question.
