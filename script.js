// Hämtar element från HTML
const form = document.querySelector("#bookingForm");
const nameInput = document.querySelector("#name");
const roomType = document.querySelector("#roomType");
const checkinDate = document.querySelector("#checkin");
const confirmation = document.querySelector("#confirmation");

// Lyssnas på när formuläret skickas
form.addEventListener("submit", function (event) {
    event.preventDefault(); // Detta stoppar sidans omladdning

    console.log("Formuläret skickades");
    console.log("Namn:", nameInput.value);
    console.log("Rumstyp:", roomType.value);
    console.log("Incheckning:", checkinDate.value);

    // Gömmer formuläret
    form.classList.add("hidden");

    // Visar upp bekräftelsen
    confirmation.classList.remove("hidden");
});
