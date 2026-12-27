let currentFilter = "All";

async function loadItems() {
    const params = new URLSearchParams();
    const search = document.getElementById("search").value.trim();

    if (search) {
        params.set("search", search);
    }

    if (currentFilter !== "All") {
        params.set("type", currentFilter);
    }

    const container = document.getElementById("items");

    try {
        const res = await fetch("/api/items?" + params.toString());
        const data = await res.json();

        if (!res.ok) {
            throw new Error(data.message || "Failed to load reports.");
        }

        render(data.items);
    } catch (err) {
        container.textContent = "Could not load reports.";
    }
}

function render(items) {
    const container = document.getElementById("items");
    container.innerHTML = "";

    if (items.length === 0) {
        container.textContent = "No reports found.";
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

        card.append(typeBadge, statusBadge, title, desc, meta);
        container.appendChild(card);
    });
}

document.getElementById("search").addEventListener("input", loadItems);

document.querySelectorAll(".filters button").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector(".filters .active")?.classList.remove("active");
        btn.classList.add("active");

        currentFilter = btn.dataset.filter;
        loadItems();
    });
});

loadItems();
