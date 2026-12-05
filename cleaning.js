
const API_URL = "https://c2ubcvgdec.execute-api.ap-southeast-2.amazonaws.com/requests";

const cleaningForm = document.getElementById("cleaningForm");
const message = document.getElementById("message");

cleaningForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const request = {
        block: document.getElementById("block").value,
        room: document.getElementById("room").value,
        cleaningType: document.getElementById("cleaningType").value,
        lastCleaned: document.getElementById("lastCleaned").value,
        details: document.getElementById("details").value
    };

    message.textContent = "Submitting your cleaning request...";
    message.style.color = "blue";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                type: "cleaning",
                data: request
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Submission failed");
        }

        message.textContent =
            "Your cleaning request has been submitted successfully!";

        message.style.color = "green";

        cleaningForm.reset();

        console.log("AWS Response:", result);

    } catch (error) {
        console.error("Error submitting cleaning request:", error);

        message.textContent =
            "Unable to submit your cleaning request. Please try again.";

        message.style.color = "red";
    }
});
