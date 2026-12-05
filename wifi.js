
const API_URL = "https://c2ubcvgdec.execute-api.ap-southeast-2.amazonaws.com/requests";

const wifiForm = document.getElementById("wifiForm");
const message = document.getElementById("message");

wifiForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const complaint = {
        block: document.getElementById("block").value,
        floor: document.getElementById("floor").value,
        issue: document.getElementById("issue").value,
        rating: Number(document.getElementById("rating").value),
        details: document.getElementById("details").value
    };

    message.textContent = "Submitting your complaint...";
    message.style.color = "blue";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                type: "wifi",
                data: complaint
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Submission failed");
        }

        message.textContent =
            "Your Wi-Fi complaint has been submitted successfully!";

        message.style.color = "green";

        wifiForm.reset();

        console.log("AWS Response:", result);

    } catch (error) {
        console.error("Error submitting complaint:", error);

        message.textContent =
            "Unable to submit your complaint. Please try again.";

        message.style.color = "red";
    }
});
