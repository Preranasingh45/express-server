// server.js
import http from "http";
import chalk from "chalk";  

const http = require("http");    

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" }); 

  if (req.url === "/") {
    res.end("Welcome to My First Node.js Server");    
  } else if (req.url === "/about") {   
    res.end("About Page");
  } else if (req.url === "/contact") {
    res.end("Contact Page");
  } else { 
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Page Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Default route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Sample API route
app.get("/api/hello", (req, res) => {
  res.json({ message: "Hello from server!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

const name = "Prerana singh";
const date = new Date(). toDateString();

console.log("Name" , name);
console.log("Date", date);

console.log(chalk.blue.bold("Hello ! "));
console.log(chalk.green("name "), chalk.yellow(name));
console.log(chalk.magenta("today's date ") , chalk.black(date));
