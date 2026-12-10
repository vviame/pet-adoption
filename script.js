const API_URL = "http://127.0.0.1:8000";

const welcomePage = document.getElementById("welcome-page");
const authPage = document.getElementById("auth-page");
const appContent = document.getElementById("app-content");

const getStarted = document.getElementById("get-started");

const loginBox = document.getElementById("login-box");
const registerBox = document.getElementById("register-box");

const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");


/* ==================== PAGE NAVIGATION ==================== */

getStarted.addEventListener("click", function() {

    welcomePage.style.display = "none";

    authPage.style.display = "flex";

});


/* ==================== LOGIN / REGISTER SWITCH ==================== */

showRegister.addEventListener("click", function(event) {

    event.preventDefault();

    loginBox.style.display = "none";

    registerBox.style.display = "block";

});


showLogin.addEventListener("click", function(event) {

    event.preventDefault();

    registerBox.style.display = "none";

    loginBox.style.display = "block";

});


/* ==================== LOAD PETS ==================== */

async function loadPets() {

    const container = document.getElementById("pets-container");

    try {

        const response = await fetch(`${API_URL}/pets`);

        const pets = await response.json();

        container.innerHTML = "";

        pets.forEach(pet => {

            const card = document.createElement("div");

            card.className = "pet-card";

            card.innerHTML = `
                <img src="${pet.image_url}" alt="${pet.name}">

                <div class="pet-info">

                    <h3>${pet.name}</h3>

                    <p>${pet.type} · ${pet.breed}</p>

                    <p>${pet.age} years · ${pet.gender}</p>

                    <p>${pet.city}</p>

                    <p>${pet.description}</p>

                    <button
                        class="adopt-button"
                        onclick="selectPet('${pet.name}')">
                        Adopt
                    </button>

                </div>
            `;

            container.appendChild(card);

        });

    } catch (error) {

        container.innerHTML = "<p>Unable to load pets.</p>";

        console.error(error);

    }

}


/* ==================== SELECT PET ==================== */

function selectPet(petName) {

    document.getElementById("adoption-pet").value = petName;

    document.getElementById("adopt").scrollIntoView({
        behavior: "smooth"
    });

}


/* ==================== REGISTER ==================== */

document.getElementById("register-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const user = {

            name: document.getElementById("register-name").value,

            email: document.getElementById("register-email").value,

            password: document.getElementById("register-password").value

        };


        try {

            const response = await fetch(`${API_URL}/users`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(user)

            });


            const result = await response.json();

            const status =
                document.getElementById("register-status");


            if (response.ok) {

                status.textContent =
                    "Account created successfully.";

                document.getElementById("register-form").reset();

                setTimeout(function() {

                    registerBox.style.display = "none";

                    loginBox.style.display = "block";

                }, 1000);

            } else {

                status.textContent =
                    "Something went wrong.";

            }

        } catch (error) {

            console.error(error);

            document.getElementById("register-status").textContent =
                "Unable to create account.";

        }

    }
);
/* ==================== LOGIN ==================== */

document.getElementById("login-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const email =
            document.getElementById("login-email").value.trim();

        const password =
            document.getElementById("login-password").value;

        const status =
            document.getElementById("login-status");

        status.textContent = "Signing in...";

        try {

            const response = await fetch(`${API_URL}/login`, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    email: email,
                    password: password
                })

            });

            const result = await response.json();

            console.log("Login response:", result);

            if (response.ok) {

                // Save the token
                localStorage.setItem(
                    "access_token",
                    result.access_token
                );

                // Save the user's email
                localStorage.setItem(
                    "user_email",
                    email
                );

                // Hide login page
                authPage.style.display = "none";

                // Show the application
                appContent.style.display = "block";

                // Load pets only after successful login
                loadPets();

            } else {

                status.textContent =
                    result.detail || "Invalid email or password.";

            }

        } catch (error) {

            console.error("Login error:", error);

            status.textContent =
                "Unable to connect to the server.";

        }

    }
);
/* ==================== ADOPTION ==================== */

document.getElementById("adoption-form").addEventListener(
    "submit",
    async function(event) {

        event.preventDefault();

        const adoption = {

            pet_name:
                document.getElementById("adoption-pet").value,

            user_name:
                document.getElementById("user-name").value,

            email:
                document.getElementById("user-email").value,

            phone:
                document.getElementById("user-phone").value,

            message:
                document.getElementById("adoption-message").value

        };


        try {

            const response = await fetch(
                `${API_URL}/adoptions`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(adoption)
                }
            );


            const result = await response.json();


            if (response.ok) {

                alert(result.message);

                document
                    .getElementById("adoption-form")
                    .reset();

            } else {

                alert("Something went wrong.");

            }

        } catch (error) {

            console.error(error);

            alert(
                "Unable to submit the adoption request."
            );

        }

    }
);
document.getElementById("pet-form").addEventListener(
    "submit",
    async function(event) {
        event.preventDefault();

        const pet = {
            name: document.getElementById("name").value,
            type: document.getElementById("type").value,
            breed: document.getElementById("breed").value,
            age: Number(document.getElementById("age").value),
            gender: document.getElementById("gender").value,
            city: document.getElementById("city").value,
            description: document.getElementById("description").value,
            status: "Available",
            image_url: document.getElementById("image_url").value
        };

        try {
            const response = await fetch(`${API_URL}/pets`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(pet)
            });

            const result = await response.json();

            const message = document.getElementById("message");

            if (response.ok) {
                message.textContent = "Pet added successfully.";
                document.getElementById("pet-form").reset();
                document.getElementById("status").value = "Available";
                loadPets();
            } else {
                message.textContent = result.detail || "Something went wrong.";
            }

        } catch (error) {
            console.error(error);
            document.getElementById("message").textContent =
                "Unable to connect to the server.";
        }
    }
);