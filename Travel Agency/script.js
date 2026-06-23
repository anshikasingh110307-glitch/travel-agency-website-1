// SMOOTH SCROLL

.document.querySelectorAll('a[href^="#"]').forEach(anchor =>{

    anchor.addEventListener('click', function(e){

        e.preventDefault();

        document.querySelector(
            this.getAttribute('href')
        ).scrollIntoView({

        });
    });
});

// SEARCH BUTTON ALERT

const searchBtn = document.querySelector(".search.btn");

if(searchBtn){

    searchBtn.addEventListener("click",() =>{

        alert(
            "Search feature successfully connected! (Demo Version)"
        );
    });
};

// CONTACT FORM

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit", function(e){

        e.preventDefault();

        alert(
            "Thank you! Your message has been sent successfully."
        );

        contactForm.reset();

    });
}

// HEADER SHADOW ON SCROLL

window.addEventListener("scroll", () =>{

    const header =
    document.querySelector(".header");

    if(window.scrollY > 50){

        header.style.boxShadow =
        "0 5px 20px rgba(0,0,0,0.15)";

    }
    else{

        header.style.boxShadow =
        "0 2px 10px rgba(0,0,0,0.08)";

    }

});

// BUTTON HOVER EFFECT

const buttons =
document.querySelectorAll(
    ".btn, .hero-btn"
);

buttons.forEach(button =>{

    button.addEventListener("mouseover", () => {

        button.style.transform =
        "scale(1.05)";
    });

    button.addEventListener("mouseout", () => {
        
        button.style.transform =
        "scale(1)";

    });

});
