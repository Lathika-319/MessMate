
const API_URL = "https://c2ubcvgdec.execute-api.ap-southeast-2.amazonaws.com/requests";


// CREATE TABLE CELL
function addCell(row, value) {
    const cell = document.createElement("td");
    cell.textContent = value ?? "";
    row.appendChild(cell);
    return cell;
}


// FORMAT DATE
function formatDate(date) {
    if (!date) return "N/A";
    return new Date(date).toLocaleString();
}


// LOAD MESS FEEDBACK FROM AWS
function renderFeedback(feedbackList) {

    const feedbackTable = document.getElementById("feedbackTable");

    feedbackTable.innerHTML = "";

    document.getElementById("totalFeedback").textContent =
        feedbackList.length;

    let totalRating = 0;
    let ratingCount = 0;

    feedbackList.forEach(item => {

        const data = item.data || {};

        totalRating +=
            Number(data.taste || 0) +
            Number(data.hygiene || 0) +
            Number(data.quality || 0);

        ratingCount += 3;

        const row = document.createElement("tr");

        [
            data.meal,
            data.taste,
            data.hygiene,
            data.quality,
            data.comments,
            formatDate(item.createdAt)
        ].forEach(value => addCell(row, value));

        feedbackTable.appendChild(row);
    });

    const average = ratingCount
        ? (totalRating / ratingCount).toFixed(1)
        : "0.0";

    document.getElementById("averageRating").textContent =
        average + " / 5";
}


// UPDATE REQUEST STATUS IN AWS
async function updateStatus(requestId, newStatus, select) {

    const previousStatus = select.dataset.previousStatus;

    select.disabled = true;

    try {
        const response = await fetch(
            API_URL + "/" + encodeURIComponent(requestId),
            {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    status: newStatus
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.error || "Unable to update status"
            );
        }

        select.dataset.previousStatus = newStatus;

        console.log("Status updated in AWS:", result);

    } catch (error) {

        console.error("Status update error:", error);

        select.value = previousStatus;

        alert(
            "Unable to update status in AWS. Please try again."
        );

    } finally {
        select.disabled = false;
    }
}


// CREATE STATUS DROPDOWN
function createStatusDropdown(item, allowedStatuses) {

    const select = document.createElement("select");

    select.className = "status-select";

    allowedStatuses.forEach(status => {

        const option = document.createElement("option");

        option.value = status;
        option.textContent = status;

        select.appendChild(option);
    });

    const currentStatus = item.status || "Pending";

    select.value = currentStatus;
    select.dataset.previousStatus = currentStatus;

    select.addEventListener("change", function() {

        const newStatus = select.value;

        updateStatus(
            item.requestId,
            newStatus,
            select
        );
    });

    return select;
}


// LOAD WIFI COMPLAINTS
function renderWifi(wifiComplaints) {

    const wifiTable = document.getElementById("wifiTable");

    wifiTable.innerHTML = "";

    document.getElementById("totalWifi").textContent =
        wifiComplaints.length;

    if (wifiComplaints.length === 0) {
        const row = document.createElement("tr");
        addCell(row, "No Wi-Fi complaints yet.");
        wifiTable.appendChild(row);
        return;
    }

    wifiComplaints.forEach(item => {

        const data = item.data || {};

        const row = document.createElement("tr");

        addCell(row, data.block);
        addCell(row, data.floor);
        addCell(row, data.issue);
        addCell(row, data.rating);
        addCell(row, data.details);

        const statusCell = document.createElement("td");

        const select = createStatusDropdown(
            item,
            ["Pending", "In Progress", "Resolved"]
        );

        statusCell.appendChild(select);
        row.appendChild(statusCell);

        addCell(row, formatDate(item.createdAt));

        wifiTable.appendChild(row);
    });
}


// LOAD CLEANING REQUESTS
function renderCleaning(cleaningRequests) {

    const cleaningTable =
        document.getElementById("cleaningTable");

    cleaningTable.innerHTML = "";

    document.getElementById("totalCleaning").textContent =
        cleaningRequests.length;

    if (cleaningRequests.length === 0) {
        const row = document.createElement("tr");
        addCell(row, "No cleaning requests yet.");
        cleaningTable.appendChild(row);
        return;
    }

    cleaningRequests.forEach(item => {

        const data = item.data || {};

        const row = document.createElement("tr");

        addCell(row, data.block);
        addCell(row, data.room);
        addCell(row, data.cleaningType);
        addCell(row, data.lastCleaned);
        addCell(row, data.details);

        const statusCell = document.createElement("td");

        const select = createStatusDropdown(
            item,
            ["Pending", "In Progress", "Completed"]
        );

        statusCell.appendChild(select);
        row.appendChild(statusCell);

        addCell(row, formatDate(item.createdAt));

        cleaningTable.appendChild(row);
    });
}


// LOAD ALL DATA FROM AWS
async function loadAdminDashboard() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch AWS requests");
        }

        const result = await response.json();

        const requests = result.requests || [];

        const feedbackList = requests.filter(
            item => item.type === "mess"
        );

        const wifiComplaints = requests.filter(
            item => item.type === "wifi"
        );

        const cleaningRequests = requests.filter(
            item => item.type === "cleaning"
        );

        renderFeedback(feedbackList);

        renderWifi(wifiComplaints);

        renderCleaning(cleaningRequests);

        console.log("Admin dashboard AWS data:", result);

    } catch (error) {

        console.error("Admin dashboard error:", error);

        document.getElementById("feedbackTable").textContent =
            "Unable to load mess feedback.";

        document.getElementById("wifiTable").textContent =
            "Unable to load Wi-Fi complaints.";

        document.getElementById("cleaningTable").textContent =
            "Unable to load cleaning requests.";

    }
}


// INITIALIZE ADMIN DASHBOARD
loadAdminDashboard();
