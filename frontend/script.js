async function processEmail() {

    const emailText =
        document.getElementById("emailText").value;

    const response = await fetch(
        "http://localhost:5000/api/email/process",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ emailText })
        }
    );

    const data = await response.json();

    document.getElementById("result").innerHTML = `
        <h3>Category: ${data.category}</h3>
        <pre>${JSON.stringify(data.extractedData, null, 2)}</pre>
    `;

    loadHistory();
    loadStats();
}

async function loadHistory() {

    const response = await fetch(
        "http://localhost:5000/api/email/all"
    );

    const emails = await response.json();

    const tbody =
        document.querySelector("#historyTable tbody");

    tbody.innerHTML = "";

    emails.forEach(email => {

        let name = "";
        let port = "";

        if (email.category === "TONNAGE") {
            name = email.extractedData?.vesselName || "";
            port = email.extractedData?.openPort || "";
        }

        if (
            email.category === "CARGO_VC" ||
            email.category === "CARGO VC"
        ) {
            name = email.extractedData?.cargoName || "";
            port = email.extractedData?.loadingPort || "";
        }

        if (
            email.category === "CARGO_TC" ||
            email.category === "CARGO TC"
        ) {
            name = email.extractedData?.accountName || "";
            port = email.extractedData?.deliveryPort || "";
        }

        tbody.innerHTML += `
            <tr>
                <td>${email.category}</td>
                <td>${name}</td>
                <td>${port}</td>
            </tr>
        `;
    });
}

function searchEmails() {

    let filter =
        document.getElementById("searchInput")
        .value
        .toUpperCase();

    let rows =
        document.querySelectorAll(
            "#historyTable tbody tr"
        );

    rows.forEach(row => {

        let text =
            row.innerText.toUpperCase();

        row.style.display =
            text.includes(filter)
            ? ""
            : "none";
    });
}

async function loadMatches() {

    const response = await fetch(
        "http://localhost:5000/api/email/matches"
    );

    const matches = await response.json();

    let html =
        "<h2>Vessel Cargo Matches</h2>";

    matches.forEach(match => {

        html += `
        <div style="
            border:1px solid #ddd;
            padding:10px;
            margin:10px;
            border-radius:8px;
        ">
            🚢 Vessel:
            <b>${match.vessel}</b>

            <br><br>

            📦 Cargo:
            <b>${match.cargo}</b>
        </div>
        `;
    });

    document.getElementById("matches")
        .innerHTML = html;
}

async function loadStats() {

    const response = await fetch(
        "http://localhost:5000/api/email/stats"
    );

    const data = await response.json();

    document.getElementById(
        "totalEmails"
    ).innerText = data.totalEmails;

    document.getElementById(
        "tonnage"
    ).innerText = data.tonnage;

    document.getElementById(
        "cargoVC"
    ).innerText = data.cargoVC;

    document.getElementById(
        "cargoTC"
    ).innerText = data.cargoTC;
}

loadHistory();
loadStats();