document.addEventListener('mousemove', (e) => {
    Object.assign(document.documentElement, {
        style: `
        --mouse-x: ${(e.clientX - window.innerWidth / 2)* -0.005}deg;
        --mouse-y: ${(e.clientY - window.innerHeight / 2)* -0.005}deg;`
    });
});
// Buttons for SCROLLING
let dashboardLink = document.getElementById("dashboard-link");
let contactLink = document.getElementById("contact-link");
let aboutLink = document.getElementById("about-link");
let learnMoreButton = document.getElementById("learn-more-button");
let contributeButton = document.getElementById("contribute-button");
let homeButtonDashboard = document.querySelector("#home-button-dashboard");
let homeButtonContact = document.querySelector("#home-button-contact");
let homeButtonAbout = document.querySelector("#home-button-about");
let loginButton = document.getElementById("login-link");

//SCROLL ITEMS
let homeSection = document.getElementById("home");
let dashboardSection = document.getElementById("dashboard");
let contactSection = document.getElementById("contact");
let aboutSection = document.getElementById("about");


document.addEventListener('scroll', () => {
    const layers = document.querySelector('.layers');
    const scrollY = window.scrollY;
    layers.style.transform = `translateZ(${scrollY * -0.5}px)`;
});

dashboardLink.addEventListener("click", () => {
    dashboardSection.scrollIntoView({
        behavior: "smooth"
    });
});
contactLink.addEventListener("click", () => {
    contactSection.scrollIntoView({
        behavior: "smooth"
    });
});
aboutLink.addEventListener("click", () => {
    aboutSection.scrollIntoView({
        behavior: "smooth"
    });
});

learnMoreButton.addEventListener("click", () => {
    contactSection.scrollIntoView({
        behavior: "smooth"
    });
});

contributeButton.addEventListener("click", () => {
    dashboardSection.scrollIntoView({
        behavior: "smooth"
    })
});

homeButtonDashboard.addEventListener("click", () => {
    homeSection.scrollIntoView({
        behavior: "smooth"
    })
});
homeButtonContact.addEventListener("click", () => {
    homeSection.scrollIntoView({
        behavior: "smooth"
    })
});
homeButtonAbout.addEventListener("click", () => {
    homeSection.scrollIntoView({
        behavior: "smooth"
    })
});

