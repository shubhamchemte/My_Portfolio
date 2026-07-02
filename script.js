const links=document.querySelectorAll("nav a");

links.forEach(link=>{

link.addEventListener("click",()=>{


const roles = [
    "Java Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const roleElement = document.getElementById("role");

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (!deleting) {
        roleElement.textContent = currentRole.substring(0, charIndex++);
        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex--);
        if (charIndex < 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();
links.forEach(a=>a.style.color="white");

link.style.color="#00bcd4";

});

});

console.log("Portfolio Loaded Successfully");