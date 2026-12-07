// GET THE FORM ELEMENTS
const reservationForm = document.getElementById("reservationForm");
const message = document.getElementById("message");
const confirmation = document.getElementById("confirmation");
const reservationDate = document.getElementById("date");

// PREVENT PAST RESERVATION DATES
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

reservationDate.min = localToday;

// SHOW RESERVATION FORM
function showReservation() {
    document.getElementById("reservation").scrollIntoView({
        behavior: "smooth"
    });
}

// HANDLE FORM SUBMISSION
reservationForm.addEventListener("submit", function(event) {

    // PREVENT PAGE RELOAD
    event.preventDefault();

    // GET CUSTOMER INFORMATION
    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const contact = document.getElementById("contact").value.trim();
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;
    const guests = Number(document.getElementById("guests").value);
    const requests = document.getElementById("requests").value.trim();

    // CLEAR PREVIOUS MESSAGES
    message.textContent = "";
    message.className = "";
    confirmation.style.display = "none";

    // CHECK RESERVATION RULES
    if (date < localToday) {
        message.textContent = "Please choose today or a future reservation date.";
        message.className = "error";
        return;
    }

    if (guests < 1 || guests > 6) {
        message.textContent = "Hidden Cafe only accepts reservations for 1 to 6 guests.";
        message.className = "error";
        return;
    }

    // DISPLAY SUCCESS MESSAGE
    message.textContent = "Your reservation has been submitted successfully!";
    message.className = "success";

    // DISPLAY RESERVATION DETAILS
    confirmation.innerHTML = `
        <h3>☕ Reservation Confirmed!</h3>
        <p>Thank you for choosing Hidden Cafe!</p>
        <br>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Contact:</strong> ${contact}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Guests:</strong> ${guests}</p>
        <p><strong>Special Requests:</strong> ${requests || "None"}</p>
    `;

    confirmation.style.display = "block";

    // CLEAR FORM AFTER SUCCESSFUL SUBMISSION
    reservationForm.reset();

    // KEEP PAST DATES DISABLED
    reservationDate.min = localToday;

});
