 const Btn = document.getElementById("eventBtn");
    const safe = document.getElementById("Email_");
    const last = document.getElementById("Box5");
    const errorImg = document.getElementById("imgError")
    const Extra = document.getElementById("extra");
    // const border = document.getElementById("enterEmail");
    const P = document.getElementById("p");
    
    let active = false;
    Btn.addEventListener('click', () => {
        //on second click gets refreshed(initial state) 
        if (active) {
            location.reload();
            return;
        }
        //on first click        
        Btn.style.backgroundImage = "linear-gradient(to right,hsl(0, 80%, 86%)";
        Btn.style.boxShadow = "0rem 1rem 0.8rem hsl(0, 80%, 86%)";
        
        if (!safe.value.includes("@") && safe.value.includes("")) {
            Extra.style.border= "2px solid hsl(0, 93%, 68%)";
            const para = document.createElement("div");
            para.id = "errorMsg";
            para.textContent = "Please provide a valid email";
            para.style.color = "hsl(0, 74%, 74%)";
            para.style.margin= 0 ;
            P.append(para);

            errorImg.classList.toggle("hidden");

        }
        active = true;
    });