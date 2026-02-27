const express = require("express");
const fs = require("fs");

const app = express();
app.use(express.json());
app.use(express.static("public"));

const FILE = "tickets.json";

// Create Ticket
app.post("/ticket", (req, res) => {
    const tickets = JSON.parse(fs.readFileSync(FILE));

    const newTicket = {
        id: Date.now(),
        name: req.body.name,
        issue: req.body.issue,
        status: "Open"
    };

    tickets.push(newTicket);

    fs.writeFileSync(FILE, JSON.stringify(tickets));
    res.send("Ticket Created");
});

// Get Tickets
app.get("/tickets", (req, res) => {
    const tickets = JSON.parse(fs.readFileSync(FILE));
    res.json(tickets);
});

app.listen(3000, () =>
    console.log("Server running at http://localhost:3000")
);
app.post("/ticket", (req, res) => {
    const tickets = JSON.parse(fs.readFileSync(FILE));

    const newTicket = {
        id: Date.now(),
        name: req.body.name,
        issue: req.body.issue,
        priority: req.body.priority,
        status: "Open",
        assignedTo: "Unassigned",
        createdAt: new Date().toLocaleString()
    };

    tickets.push(newTicket);

    fs.writeFileSync(FILE, JSON.stringify(tickets, null, 2));
    res.send("Ticket Created");
});

app.post("/login", (req, res) => {

 const users =
 JSON.parse(fs.readFileSync("users.json"));

 const user = users.find(
  u =>
   u.username === req.body.username &&
   u.password === req.body.password
 );

 if(user){
   res.json(user);
 } else {
   res.status(401).send("Invalid");
 }
});