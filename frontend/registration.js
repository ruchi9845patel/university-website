const registrationForm = document.getElementById("registrationForm");
const registrationMessage = document.getElementById("registrationMessage");

registrationForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = registrationForm.querySelector('input[name="name"]').value;
    const email = registrationForm.querySelector('input[name="email"]').value;
    const phone = registrationForm.querySelector('input[name="phone"]').value;
    const password = registrationForm.querySelector('input[name="password"]').value;
    const confirmPassword = registrationForm.querySelector('input[name="confirmPassword"]').value;

    try {
const response = await fetch("https://university-website-qg04.onrender.com/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                phone,
                password,
                confirmPassword
            })
        });

        const data = await response.json();

        registrationMessage.textContent = data.message;
        console.log("Status:", response.status);
console.log("Response:", data);
        registrationMessage.style.color = response.ok ? "green" : "red";

       if (response.ok) {
    window.location.href = "home.html";
}

    } catch (error) {
        registrationMessage.textContent = "Something went wrong. Please try again.";
        registrationMessage.style.color = "red";
        console.log(error);
    }
});