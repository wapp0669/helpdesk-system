async function createTicket() {
    const name = document.getElementById("name").value;
    const issue = document.getElementById("issue").value;

    await fetch("/ticket", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, issue })
    });

    loadTickets();
}

async function loadTickets() {
    const res = await fetch("/tickets");
    const data = await res.json();

    const list = document.getElementById("tickets");
    list.innerHTML = "";

    data.forEach(t => {
        list.innerHTML += `<li>${t.name} - ${t.issue} (${t.status})</li>`;
    });
}

loadTickets();
app.put("/ticket/:id", (req, res) => {

    const tickets = JSON.parse(fs.readFileSync(FILE));

    const ticket = tickets.find(
        t => t.id == req.params.id
    );

    if (ticket) {
        ticket.status = req.body.status;
        ticket.assignedTo = req.body.assignedTo;

        fs.writeFileSync(FILE, JSON.stringify(tickets, null, 2));
        res.send("Updated");
    } else {
        res.status(404).send("Ticket not found");
    }
});

const priority =
document.getElementById("priority").value;

await fetch("/ticket", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, issue, priority })
});

async function createTicket() {
    const name = document.getElementById("name").value;
    const issue = document.getElementById("issue").value;
    const priority =
        document.getElementById("priority").value;

    await fetch("/ticket", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, issue, priority })
    });

    loadTickets();
}

async function loadTickets() {

    const res = await fetch("/tickets");
    const data = await res.json();

    const list = document.getElementById("tickets");
    list.innerHTML = "";

    data.forEach(t => {

        list.innerHTML += `
        <li>
        ${t.name} - ${t.issue}
        [${t.priority}]
        (${t.status})

        <button onclick="updateStatus(${t.id})">
        Close
        </button>
        </li>`;
    });
}


// ✅ ADD THIS FUNCTION HERE
async function updateStatus(id) {

    await fetch(`/ticket/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            status: "Closed",
            assignedTo: "Admin"
        })
    });

    loadTickets();
}

loadTickets();