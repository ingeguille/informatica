/*=========================================================
CLAUSTRO DOCENTE
Ingeniería Informática
=========================================================*/

AOS.init({
    duration: 900,
    once: false
});

/*=========================================================
SCROLL SUAVE MENU
=========================================================*/

document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', function (e) {

        e.preventDefault();

        const destino = document.querySelector(this.getAttribute('href'));

        destino.scrollIntoView({
            behavior: 'smooth'
        });

    });

});

/*=========================================================
MENU ACTIVO
=========================================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/*=========================================================
CAMBIO DE COLOR NAVBAR
=========================================================*/

window.addEventListener("scroll", () => {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 60) {

        navbar.style.background = "#003A70";

        navbar.style.boxShadow = "0 8px 25px rgba(0,0,0,.15)";

    } else {

        navbar.style.background = "rgba(0,58,112,.90)";

        navbar.style.boxShadow = "none";

    }

});

/*=========================================================
SCROLL CON RUEDA
=========================================================*/

let wheelLocked = false;

window.addEventListener("wheel", function (e) {

    if (wheelLocked) return;

    wheelLocked = true;

    const current = getCurrentSection();

    if (e.deltaY > 0) {

        if (current.nextElementSibling) {

            current.nextElementSibling.scrollIntoView({
                behavior: "smooth"
            });

        }

    } else {

        if (current.previousElementSibling &&
            current.previousElementSibling.tagName === "SECTION") {

            current.previousElementSibling.scrollIntoView({
                behavior: "smooth"
            });

        }

    }

    setTimeout(() => {

        wheelLocked = false;

    }, 800);

});

/*=========================================================
FLECHAS DEL TECLADO
=========================================================*/

document.addEventListener("keydown", function (e) {

    const current = getCurrentSection();

    if (

        e.key === "ArrowDown" ||

        e.key === "PageDown" ||

        e.key === " "

    ) {

        e.preventDefault();

        if (current.nextElementSibling) {

            current.nextElementSibling.scrollIntoView({

                behavior: "smooth"

            });

        }

    }

    if (

        e.key === "ArrowUp" ||

        e.key === "PageUp"

    ) {

        e.preventDefault();

        if (current.previousElementSibling &&
            current.previousElementSibling.tagName === "SECTION") {

            current.previousElementSibling.scrollIntoView({

                behavior: "smooth"

            });

        }

    }

});

/*=========================================================
SECCION ACTUAL
=========================================================*/

function getCurrentSection() {

    let current = sections[0];

    sections.forEach(section => {

        const rect = section.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {

            current = section;

        }

    });

    return current;

}

/*=========================================================
BOTON HOME
=========================================================*/

const homeButton = document.createElement("button");

homeButton.innerHTML = '<i class="fas fa-arrow-up"></i>';

homeButton.className = "btn-home";

document.body.appendChild(homeButton);

homeButton.addEventListener("click", () => {

    document.querySelector("#inicio").scrollIntoView({

        behavior: "smooth"

    });

});

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        homeButton.style.opacity = "1";

        homeButton.style.visibility = "visible";

    } else {

        homeButton.style.opacity = "0";

        homeButton.style.visibility = "hidden";

    }

});

/*=========================================================
CONTADOR DE SECCIONES
=========================================================*/

const counter = document.createElement("div");

counter.className = "slide-counter";

document.body.appendChild(counter);

function updateCounter() {

    let currentIndex = 1;

    sections.forEach((section, index) => {

        const rect = section.getBoundingClientRect();

        if (rect.top <= 150 && rect.bottom >= 150) {

            currentIndex = index + 1;

        }

    });

    counter.innerHTML = currentIndex + " / " + sections.length;

}

window.addEventListener("scroll", updateCounter);

updateCounter();

/*=========================================================
ATAJOS
=========================================================*/

document.addEventListener("keydown", function(e){

    if(e.key==="Home"){

        document.querySelector("#inicio").scrollIntoView({

            behavior:"smooth"

        });

    }

    if(e.key==="End"){

        document.querySelector("#cierre").scrollIntoView({

            behavior:"smooth"

        });

    }

});

console.log("Presentación cargada correctamente.");
