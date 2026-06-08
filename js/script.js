
if (!window.location.pathname.includes("index.html")) {

    if (localStorage.getItem("isLoggedIn") !== "true") {
        window.location.href = "index.html";
    }
}


const form = document.getElementById("login-form");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const errorDiv = document.getElementById("error-message");

        
        errorDiv.textContent = "";

        if (email === "" || password === "") {
            errorDiv.textContent = "Veuillez remplir tous les champs.";
            return;
        }

  
        if (email === "user@club.tn" && password === "1234") {

   
            localStorage.setItem("isLoggedIn", "true");

    
            window.location.href = "home.html";

        } else {
            errorDiv.textContent = "Email ou mot de passe incorrect.";
        }

    });

}



const evenements = [
{
    id: 1,
    titre: "Soirée Gnawa Traditionnelle",
    date: "15 mars 2026 – 20h00",
    lieu: "Dar Lasram",
    image: "images/event1.png",
    description: "Une soirée immersive avec musique Gnawa.",
    places: "45 places disponibles"
},
{
    id: 2,
    titre: "Exposition Arts Modernes",
    date: "20 mars 2026",
    lieu: "Galerie",
    image: "images/event2.png",
    description: "Exposition d'art moderne.",
    places: "30 places disponibles"
},
{
    id: 3,
    titre: "Atelier Théâtre",
    date: "25 mars 2026",
    lieu: "Centre culturel",
    image: "images/event3.png",
    description: "Atelier pour jeunes.",
    places: "20 places disponibles"
},
{
    id: 4,
    titre: "Soirée Poésie Arabe",
    date: "12 avril 2026",
    lieu: "Dar Ben Abdallah",
    image: "images/event4.png",
    description: "Une soirée dédiée à la poésie arabe avec lectures et ambiance culturelle.",
    places: "25 places disponibles"
}
];




const registerForm = document.getElementById("register-form");

if (registerForm) {

    registerForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = document.getElementById("nom").value.trim();
        const email = document.getElementById("email").value.trim();
        const telephone = document.getElementById("telephone").value.trim();
        const places = document.getElementById("places").value.trim();
        const message = document.getElementById("message").value.trim();

        const errorDiv = document.getElementById("error-message");
        const successDiv = document.getElementById("success-message");

        errorDiv.style.display = "none";
        successDiv.style.display = "none";

        if (nom.length < 3) {
            errorDiv.textContent = "Nom invalide";
            errorDiv.style.display = "block";
            return;
        }

        if (!email.includes("@")) {
            errorDiv.textContent = "Email invalide";
            errorDiv.style.display = "block";
            return;
        }

        if (!/^\d{8}$/.test(telephone)) {
            errorDiv.textContent = "Téléphone doit contenir 8 chiffres";
            errorDiv.style.display = "block";
            return;
        }

        if (places < 1 || places > 10) {
            errorDiv.textContent = "Nombre de places invalide";
            errorDiv.style.display = "block";
            return;
        }

       
        const inscription = {
            nom,
            email,
            telephone,
            places,
            message
        };

        let inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];

        inscriptions.push(inscription);

        localStorage.setItem("inscriptions", JSON.stringify(inscriptions));

        // SUCCESS
        successDiv.textContent = "Inscription réussie !";
        successDiv.style.display = "block";

        setTimeout(() => {
            window.location.href = "profile.html";
        }, 2000);
    });
}
const list = document.getElementById("inscriptions-list");

if (list) {

    const inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];

    const userEmail = document.getElementById("user-email");
    userEmail.textContent = "user@club.tn";

    inscriptions.forEach(ins => {
        list.innerHTML += `
            <li>
                ${ins.nom} - ${ins.email} - ${ins.places} places
            </li>
        `;
    });
}
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}
const titre = document.getElementById("event-titre");

if (titre) {

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    const event = evenements.find(e => e.id == id);

    if (event) {
        document.getElementById("event-titre").textContent = event.titre;
        document.getElementById("event-image").src = event.image;
        document.getElementById("event-infos").textContent =
            event.date + " | " + event.lieu;
        document.getElementById("event-description").textContent =
            event.description;
    }
}
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("register-form");

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault(); // bloque le rechargement

            const nom = document.getElementById("nom").value;
            const email = document.getElementById("email").value;
            const event = document.getElementById("event").value;

            let inscriptions = JSON.parse(localStorage.getItem("inscriptions")) || [];

            inscriptions.push({
                nom: nom,
                email: email,
                event: event
            });

            localStorage.setItem("inscriptions", JSON.stringify(inscriptions));

            document.getElementById("success-message").style.display = "block";
            document.getElementById("success-message").textContent = "Inscription réussie !";

            form.reset();
        });
    }

});