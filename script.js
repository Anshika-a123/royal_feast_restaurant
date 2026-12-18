const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("bookingMessage").textContent =
        "Thank you! Your booking request has been received.";

    bookingForm.reset();
});
 

 

        