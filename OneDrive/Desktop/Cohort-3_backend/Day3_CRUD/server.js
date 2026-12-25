const express = require('express');
const app = express();
const port = 3000;

app.use(express.json()); // Middleware to parse JSON body`

let users = []

//get all users
app.get('/', (req, res) => {
  res.send(users);
});

//create user
app.post("/create", (req, res) => {
  let body = req.body;
  users.push(body);
  res.send("Users saved successfully");
});

//delete user
app.delete("/delete/:id", (req, res) => {
  let id = req.params.id;
  let userData = users.filter(user => user.id != id);
  users = userData;
  res.send(userData);
});

//update user
app.put("/update/:id", (req, res) => {
  let { id } = req.params;
  let { name } = req.body;
  let updatedData = users.map((val) => val.id == id ? { ...val, name } : val);
  res.send(updatedData);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});