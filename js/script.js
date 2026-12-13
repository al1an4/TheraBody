	// Menú para celulares

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Abrir menú");
        });
    });

}


	// Opciones de accesibilidad

const contrastOption = document.querySelector("#access-contrast");
const largeTextOption = document.querySelector("#access-large-text");
const linksOption = document.querySelector("#access-links");
const simpleOption = document.querySelector("#access-simple");
const motionOption = document.querySelector("#access-motion");

if (contrastOption) {
    contrastOption.addEventListener("change", () => {
        document.body.classList.toggle("alto-contraste", contrastOption.checked);
    });
}

if (largeTextOption) {
    largeTextOption.addEventListener("change", () => {
        document.body.classList.toggle("texto-grande", largeTextOption.checked);
    });
}

if (linksOption) {
    linksOption.addEventListener("change", () => {
        document.body.classList.toggle("resaltar-elementos", linksOption.checked);
    });
}

if (simpleOption) {
    simpleOption.addEventListener("change", () => {
        document.body.classList.toggle("lectura-sencilla", simpleOption.checked);
    });
}

if (motionOption) {
    motionOption.addEventListener("change", () => {
        document.body.classList.toggle("reducir-movimiento", motionOption.checked);
    });
}

	// Cerrar accesibilidad

const accessibilityWidget = document.querySelector("#accesibilidad");

document.addEventListener("click", (event) => {
    if (accessibilityWidget &&
        !accessibilityWidget.contains(event.target)) {
        accessibilityWidget.open = false;
    }
});

	// Formulario de reservaciones

const bookingForm = document.querySelector("#booking-form");
const dateInput = document.querySelector("#appointment-date");
const timeSelect = document.querySelector("#appointment-time");
const summary = document.querySelector("#booking-summary");
const formMessage = document.querySelector("#form-message");


	// Calendario y fechas disponibles

if (dateInput && typeof flatpickr !== "undefined") {

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    flatpickr(dateInput, {
        locale: "es",
        dateFormat: "Y-m-d",
        minDate: tomorrow,
        disableMobile: true,

        disable: [
            function (date) {
                return date.getDay() === 0 ||
                       date.getDay() === 5 ||
                       date.getDay() === 6;
            }
        ],

        onChange: function (selectedDates, dateString) {
            timeSelect.innerHTML = "";

            if (!dateString) {
                timeSelect.add(new Option("Primero selecciona una fecha", ""));
                return;
            }

            timeSelect.add(new Option("Selecciona un horario", ""));

            const availableTimes = [
                "8:00 AM",
                "9:00 AM",
                "10:00 AM",
                "11:00 AM",
                "1:00 PM",
                "2:00 PM",
                "3:00 PM",
                "4:00 PM"
            ];

            availableTimes.forEach((time) => {
                timeSelect.add(new Option(time, time));
            });

            dateInput.setCustomValidity("");
        }
    });

}


	// Solicitud de cita

if (bookingForm) {

    bookingForm.addEventListener("submit", (event) => {

        event.preventDefault();

        formMessage.textContent = "";
        summary.hidden = true;

        if (!bookingForm.reportValidity()) {
            return;
        }

        const data = new FormData(bookingForm);
        const chosenDate = new Date(data.get("fecha") + "T12:00:00");
        const selectedDay = chosenDate.getDay();

        if (selectedDay < 1 || selectedDay > 4) {
            formMessage.textContent = "Por favor, selecciona un día de lunes a jueves.";
            return;
        }

        if (!data.get("hora")) {
            formMessage.textContent = "Selecciona uno de los horarios disponibles.";
            return;
        }

        const dateText = chosenDate.toLocaleDateString("es-PR", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    // Evitar que los datos escritos se interpreten como código HTML

        const safe = (value) => String(value || "").replace(/[&<>"']/g, (char) => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char]));

        summary.innerHTML = `
            <h3>Resumen de tu solicitud</h3>

            <p><strong>Nombre:</strong> ${safe(data.get("nombre"))}</p>

            <p><strong>Correo:</strong> ${safe(data.get("correo"))}</p>

            <p><strong>Servicio:</strong> ${safe(data.get("masaje"))}</p>

            <p><strong>Duración:</strong> ${safe(data.get("duracion"))}</p>

            <p><strong>Fecha:</strong> ${safe(dateText)}</p>

            <p><strong>Hora:</strong> ${safe(data.get("hora"))}</p>

            <p><strong>Nota:</strong> ${safe(data.get("observaciones") || "No indicada")}</p>

            <p><strong>Importante:</strong> Esta es una vista previa académica.
            No se envió ni guardó la información y la cita no está confirmada.</p>
        `;

        summary.hidden = false;

        formMessage.textContent =
            "Vista previa preparada. La reservación todavía no está confirmada.";

        summary.scrollIntoView({
            behavior: motionOption && motionOption.checked ? "auto" : "smooth",
            block: "nearest"
        });

    });

}


	// Formulario de empleo

const careersForm = document.querySelector("#careers-form");

if (careersForm) {

    careersForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!careersForm.reportValidity()) {
            return;
        }

        document.querySelector("#job-form-message").textContent =
            "Tu solicitud de demostración está preparada. No se envió ni se guardó información.";

        careersForm.reset();

    });

}