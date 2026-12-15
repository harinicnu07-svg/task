const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON requests
app.use(express.json());

// Sample in-memory employee data
let employees = [
  { id: 1, name: 'Arun Kumar', role: 'Software Engineer', department: 'IT', salary: 75000 },
  { id: 2, name: 'Priya Sharma', role: 'HR Manager', department: 'Human Resources', salary: 68000 }
];

// 1. GET all employees
app.get('/api/employees', (req, res) => {
  res.status(200).json(employees);
});

// 2. GET a single employee by ID
app.get('/api/employees/:id', (req, res) => {
  const employee = employees.find(emp => emp.id === parseInt(req.params.id));
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  res.status(200).json(employee);
});

// 3. POST (Add a new employee)
app.post('/api/employees', (req, res) => {
  const { name, role, department, salary } = req.body;

  if (!name || !role) {
    return res.status(400).json({ message: 'Name and role are required' });
  }

  const newEmployee = {
    id: employees.length ? employees[employees.length - 1].id + 1 : 1,
    name,
    role,
    department: department || 'General',
    salary: salary || 0
  };

  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

// 4. PUT (Update employee details)
app.put('/api/employees/:id', (req, res) => {
  const employee = employees.find(emp => emp.id === parseInt(req.params.id));
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  const { name, role, department, salary } = req.body;
  if (name) employee.name = name;
  if (role) employee.role = role;
  if (department) employee.department = department;
  if (salary !== undefined) employee.salary = salary;

  res.status(200).json(employee);
});

// 5. DELETE an employee
app.delete('/api/employees/:id', (req, res) => {
  const index = employees.findIndex(emp => emp.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Employee not found' });
  }

  const deletedEmployee = employees.splice(index, 1);
  res.status(200).json({ message: 'Employee deleted', employee: deletedEmployee[0] });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});