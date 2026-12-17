const contactFrom=document.getElementById("contactForm");
const formMessage=document.getElementById("formMessage")

contactFrom.addEventListener("submit",async (e)=>{
    e.preventDefault();
    const name=document.querySelector('input[name="name"]').value;
    const email=document.querySelector('input[name="email"]').value;
    const message=document.querySelector('textarea[name="message"]').value;
    const subject=document.querySelector('input[name="subject"]').value;
    try {
       const response = await fetch("https://university-website-qg04.onrender.com/api/contact", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,email,message,subject
            })
        })
        const data=await response.json();
        if(response.ok) {
            formMessage.textContent=data.message;
            formMessage.style.color="green";
            contactFrom.reset();
        } else {
            formMessage.textContent=data.message;
            formMessage.style.color="red";
        }
        console.log(data);
    } catch(error) {
        console.log(error.message)
        formMessage.textContent="Something went wrong. Please try agian..";
        formMessage.style.color="red";
    }
})