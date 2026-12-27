async function checkLogin() {
    try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();

        if (!data.loggedIn) {
            window.location.href = "/login.html";
            return false;
        }

        return true;
    } catch (err) {
        window.location.href = "/login.html";
        return false;
    }
}

async function loadItems() {
    const container = document.getElementById("items");

    try {
        const res = await fetch("/api/items");

        if (res.status === 401) {
            window.location.href = "/login.html";
            return;
        }

        const data = await res.json();
        render(data.items);
    } catch (err) {
        container.textContent = "Could not load reports.";
    }
}

function render(items) {
    const container = document.getElementById("items");
    container.innerHTML = "";

    if (items.length === 0) {
        container.textContent = "No reports yet.";
        return;
    }

    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "card" + (item.status === "Returned" ? " returned" : "");

        const typeBadge = document.createElement("span");
        typeBadge.className = "badge " + item.report_type;
        typeBadge.textContent = item.report_type;

        const statusBadge = document.createElement("span");
        statusBadge.className = "badge " + item.status;
        statusBadge.textContent = item.status;

        const title = document.createElement("h3");
        title.textContent = item.item_name;

        const desc = document.createElement("p");
        desc.textContent = item.description;

        const meta = document.createElement("div");
        meta.className = "meta";
        meta.textContent = item.location + " • " + item.report_date;

        const btn = document.createElement("button");
        const newStatus = item.status === "Active" ? "Returned" : "Active";

        btn.textContent = "Mark as " + newStatus;
        btn.addEventListener("click", () => updateStatus(item.id, newStatus));

        card.append(typeBadge, statusBadge, title, desc, meta, btn);
        container.appendChild(card);
    });
}

async function updateStatus(id, status) {
    const message = document.getElementById("message");

    try {
        const res = await fetch("/api/items/" + id + "/status", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status })
        });

        if (res.status === 401) {
            window.location.href = "/login.html";
            return;
        }

        const data = await res.json();
        message.textContent = data.message;

        if (res.ok && data.success) {
            loadItems();
        }
    } catch (err) {
        message.textContent = "Could not reach the server.";
    }
}

document.getElementById("logout").addEventListener("click", async () => {
    try {
        await fetch("/api/auth/logout", {
            method: "POST"
        });
    } finally {
        window.location.href = "/login.html";
    }
});

checkLogin().then(ok => {
    if (ok) {
        loadItems();
    }
});
