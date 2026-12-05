
const API_URL = "https://c2ubcvgdec.execute-api.ap-southeast-2.amazonaws.com/requests";

const feedbackForm = document.getElementById("feedbackForm");
const message = document.getElementById("message");

feedbackForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const feedback = {
        meal: document.getElementById("meal").value,
        taste: Number(document.getElementById("taste").value),
        hygiene: Number(document.getElementById("hygiene").value),
        quality: Number(document.getElementById("quality").value),
        comments: document.getElementById("comments").value
    };

    message.textContent = "Submitting your feedback...";
    message.style.color = "blue";

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                type: "mess",
                data: feedback
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Submission failed");
        }

        message.textContent =
            "Thank you! Your feedback has been submitted successfully.";

        message.style.color = "green";

        feedbackForm.reset();

        console.log("AWS Response:", result);

    } catch (error) {

        console.error("Feedback submission error:", error);

        message.textContent =
            "Unable to submit feedback. Please try again.";

        message.style.color = "red";
    }
});
