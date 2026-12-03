
const form = document.getElementById("leakForm");
const reportList = document.getElementById("reportList");

let reports = JSON.parse(
    localStorage.getItem("waterReports") || "[]"
);

function saveReports() {
    localStorage.setItem(
        "waterReports",
        JSON.stringify(reports)
    );
}

function updateDashboard() {
    document.getElementById("total").textContent =
        reports.length;

    document.getElementById("pending").textContent =
        reports.filter(r => r.status === "Pending").length;

    document.getElementById("resolved").textContent =
        reports.filter(r => r.status === "Resolved").length;
}

function displayReports() {
    reportList.innerHTML = "";

    if (reports.length === 0) {
        reportList.textContent =
            "No reports submitted yet.";
        updateDashboard();
        return;
    }

    reports.forEach(report => {
        const card = document.createElement("div");
        card.className = "report-card";

        const title = document.createElement("h3");
        title.textContent = report.type;

        const details = document.createElement("p");
        details.textContent =
            "Name: " + report.name +
            " | Location: " + report.location;

        const description = document.createElement("p");
        description.textContent =
            "Description: " + report.description;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = "Status: " + report.status;

        card.append(title, details, description, status);

        if (report.photo) {
            const img = document.createElement("img");
            img.src = report.photo;
            img.alt = "Uploaded leakage";
            img.className = "report-photo";
            card.appendChild(img);
        }

        reportList.appendChild(card);
    });

    updateDashboard();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const location = document.getElementById("location").value.trim();
    const type = document.getElementById("type").value;
    const description =
        document.getElementById("description").value.trim();

    const photoInput = document.getElementById("photo");
    const photoFile = photoInput.files[0];

    const newReport = {
        id: Date.now(),
        name,
        location,
        type,
        description,
        photo: "",
        status: "Pending"
    };

    function finishReport() {
        reports.unshift(newReport);
        saveReports();
        displayReports();
        form.reset();

        alert("Your leakage report was submitted successfully!");
    }

    if (photoFile) {
        if (!photoFile.type.startsWith("image/")) {
            alert("Please select an image file.");
            return;
        }

        if (photoFile.size > 2 * 1024 * 1024) {
            alert("Please choose an image smaller than 2 MB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function() {
            newReport.photo = reader.result;
            finishReport();
        };

        reader.onerror = function() {
            alert("Could not read the image. Please try again.");
        };

        reader.readAsDataURL(photoFile);
    } else {
        finishReport();
    }
});

displayReports();
