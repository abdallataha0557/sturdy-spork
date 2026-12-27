document.getElementById("report_date").valueAsDate = new Date();

document.getElementById("reportForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const message = document.getElementById("message");

    const body = {
        item_name: document.getElementById("item_name").value.trim(),
        description: document.getElementById("description").value.trim(),
        location: document.getElementById("location").value.trim(),
        report_date: document.getElementById("report_date").value,
        report_type: document.getElementById("report_type").value
    };

    try {
        const res = await fetch("/api/items", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        const data = await res.json();

        message.textContent = data.message;
        message.className = data.success ? "ok" : "error";

        if (data.success) {
            document.getElementById("reportForm").reset();
            document.getElementById("report_date").valueAsDate = new Date();
        }
    } catch (err) {
        message.textContent = "Could not reach the server.";
        message.className = "error";
    }
});
