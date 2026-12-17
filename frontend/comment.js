const commentForm=document.getElementById("commentForm");
const commentMessage=document.getElementById("commentMessage");


commentForm.addEventListener("submit",async(e)=>{
    e.preventDefault();
    const name=document.querySelector('input[name="name"]').value;
    const email=document.querySelector('input[name="email"]').value;
    const comment=document.querySelector('textarea[name="comment"]').value;
    try {
        const response = await fetch("https://university-website-qg04.onrender.com/api/comment", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                name,email,comment
            })
        })
        const data= await response.json();
        if(response.ok) {
            commentMessage.textContent=data.message;
            commentMessage.style.color="green";
            commentForm.reset()
        } else {
            commentMessage.textContent=data.message;
            commentMessage.style.color="red";
        }
        console.log(data);
    } catch(error) {
        console.log(error.message)
        commentMessage.textContent="Something Went Wrong, Please try again...";
        commentMessage.style.color="red";
    }
    
})