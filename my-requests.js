
const API_URL = "https://c2ubcvgdec.execute-api.ap-southeast-2.amazonaws.com/requests";

const wifiContainer = document.getElementById("wifiRequests");
const cleaningContainer = document.getElementById("cleaningRequests");


// DISPLAY STATUS
function getStatusClass(status) {
    if (status === "In Progress") return "in-progress";
    if (status === "Resolved") return "resolved";
    if (status === "Completed") return "completed";
    return "pending";
}


// CREATE REQUEST CARD
function createCard(title, details, status) {
    const card = document.createElement("div");
    card.className = "request-card";

    const heading = document.createElement("h3");
    heading.textContent = title;
    card.appendChild(heading);

    details.forEach(detail => {
        const paragraph = document.createElement("p");
        paragraph.textContent = detail;
        card.appendChild(paragraph);
    });

    const statusLabel = document.createElement("span");
    statusLabel.className = "status " + getStatusClass(status);
    statusLabel.textContent = "Status: " + status;

    card.appendChild(statusLabel);

    return card;
}


// FORMAT DATE
function formatDate(date) {
    if (!date) return "Not available";

    return new Date(date).toLocaleString();
}


// LOAD REQUESTS FROM AWS
async function loadRequests() {

    wifiContainer.textContent = "Loading Wi-Fi complaints...";
    cleaningContainer.textContent = "Loading cleaning requests...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch requests");
        }

        const result = await response.json();

        const requests = result.requests || [];

        const wifiRequests = requests.filter(
            item => item.type === "wifi"
        );

        const cleaningRequests = requests.filter(
            item => item.type === "cleaning"
        );

        let inProgressCount = 0;
        let completedCount = 0;


        // DISPLAY WIFI REQUESTS
        wifiContainer.innerHTML = "";

        if (wifiRequests.length === 0) {
            wifiContainer.textContent = "No Wi-Fi complaints yet.";
        } else {

            wifiRequests.forEach(item => {

                const data = item.data || {};
                const status = item.status || "Pending";

                if (status === "In Progress") {
                    inProgressCount++;
                }

                if (status === "Resolved") {
                    completedCount++;
                }

                const card = createCard(
                    "📶 Wi-Fi Complaint",
                    [
                        "Block: " + (data.block || "N/A"),
                        "Floor: " + (data.floor || "N/A"),
                        "Issue: " + (data.issue || "N/A"),
                        "Rating: " + (data.rating || "N/A"),
                        "Details: " + (data.details || "None"),
                        "Submitted: " + formatDate(item.createdAt)
                    ],
                    status
                );

                wifiContainer.appendChild(card);
            });
        }


        // DISPLAY CLEANING REQUESTS
        cleaningContainer.innerHTML = "";

        if (cleaningRequests.length === 0) {
            cleaningContainer.textContent = "No cleaning requests yet.";
        } else {

            cleaningRequests.forEach(item => {

                const data = item.data || {};
                const status = item.status || "Pending";

                if (status === "In Progress") {
                    inProgressCount++;
                }

                if (status === "Completed") {
                    completedCount++;
                }

                const card = createCard(
                    "🧹 Room Cleaning Request",
                    [
                        "Block: " + (data.block || "N/A"),
                        "Room: " + (data.room || "N/A"),
                        "Cleaning: " + (data.cleaningType || "N/A"),
                        "Last Cleaned: " + (data.lastCleaned || "N/A"),
                        "Details: " + (data.details || "None"),
                        "Submitted: " + formatDate(item.createdAt)
                    ],
                    status
                );

                cleaningContainer.appendChild(card);
            });
        }


        // UPDATE SUMMARY
        document.getElementById("totalRequests").textContent =
            requests.filter(item =>
                item.type === "wifi" || item.type === "cleaning"
            ).length;

        document.getElementById("inProgress").textContent =
            inProgressCount;

        document.getElementById("completed").textContent =
            completedCount;

        console.log("AWS Requests Loaded:", result);

    } catch (error) {

        console.error("Error loading requests:", error);

        wifiContainer.textContent =
            "Unable to load Wi-Fi complaints. Please try again.";

        cleaningContainer.textContent =
            "Unable to load cleaning requests. Please try again.";
    }
}


// LOAD WHEN PAGE OPENS
loadRequests();
