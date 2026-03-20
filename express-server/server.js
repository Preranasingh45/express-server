// server.js
import express from "express";
import chalk from "chalk";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(express.json());   

const members = [
  {id:1, name: "prerana", email: "prerana@gmail.com"},
  {id:2, name: "anmol", email: "anmol@gmail.com"},
  {id:3, name: "priya", email: "priya@gmail.com"},
]; 
app.get("/members/:id", (req, res) => {
  const memberId = parseInt(req.params.id);

  const member = members.find(u => u.id === memberId);
  
  if(!member) {
    return res.status(404).json({message: "user not found "}); 
  }
  res.json(member);
})



let users = [
  {id: 1, name: "rahul"},
  {id: 2, name: "Priya"}
];

app.get("/api/users" , (req, res) => {
  res.json(users);
});

app.post("/api/users" , (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name
  };

  users.push(newUser);
  res.json({
    message: "User added sucessfully",
    user: newUser
  });
});

//app.use(express.static("public"));

// Routes
app.get("/", (req, res) => {
  res.send("Welcome to My Express App!");
});

app.get("/whether/:city", (req, res) => {
  const users = [
    { city: "Delhi", temp: "30'C" },
    { id: "Patna", name: "40'C" },
    { id: "Jaipur", name: "32'C" }
  ];
  res.json(users);
});

app.get("/about", (req, res) => {
  res.send("This project is a simple Express server demonstrating routes.");
});

app.get("/contact", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "contact.html"));
});

//app.get("/api/hello", (req, res) => {
  //res.json({ message: "Hello from server!" });
//});

// Start server
app.listen(PORT, () => {
  console.log(chalk.blue.bold(`Server running at http://localhost:${PORT}`));
});

// Chalk output
const name = "Prerana Singh";
const date = new Date().toDateString();

console.log(chalk.green("Name:"), chalk.yellow(name));
console.log(chalk.magenta("Today's Date:"), chalk.cyan(date));
