// Select all professional links
const links = document.querySelectorAll(".links a");

// Track when someone clicks a link
links.forEach(link => {

    link.addEventListener("click", function () {

        console.log("Opening:", this.href);

    });

});

// Welcome message
console.log("Welcome to my digital business card!");
