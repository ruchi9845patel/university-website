
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = loginForm.querySelector('input[name="email"]').value;
    const password = loginForm.querySelector('input[name="password"]').value;

    try {
const response = await fetch("https://university-website-qg04.onrender.com/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email,
                password
            })
        });

        const data = await response.json();

        loginMessage.textContent = data.message;
        loginMessage.style.color = response.ok ? "green" : "red";

        if (response.ok) {
    window.location.href = "home.html";
}

        console.log("Status:", response.status);
        console.log("Response:", data);

    } catch (error) {
        loginMessage.textContent = "Something went wrong. Please try again.";
        loginMessage.style.color = "red";

        console.log(error);
    }
});
