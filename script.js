const adminEmail = "someone@admin.com";
const adminPassword = "Admin@123";

const userEmail = "someone@user.com";
const userPassword = "User@123";

let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");
let loginButton = document.getElementById("submitButton");
loginButton.addEventListener("click", login);

const form = document.querySelector("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;

    if (email === adminEmail && password === adminPassword) {
        alert("Admin login successful!");
        window.location.href = "dashboard.html";
    } 
    else if (email === userEmail && password === userPassword) {
        alert("User login successful!");
        window.location.href = "index.html";
    } 
    else {
        alert("Invalid email or password.");
    }
});

const links = document.querySelectorAll('#navbar a');
  let currentPage = window.location.pathname.split("/").pop();

  // Fix for homepage ("/" → index.html)
  if (currentPage === "") {
    currentPage = "index.html";
  }

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

const bar = document.getElementById('bar');
const navbar = document.getElementById('navbar');
const close = document.getElementById('close');

if(bar){
    bar.addEventListener('click', () => {
        navbar.classList.add('active');
    });

}

if(close){
    close.addEventListener('click', ()=>{
        navbar.classList.remove('active');
    })
}

// let MainImg = document.getElementById("MainImg");
let imgClass = document.getElementsByClassName("pro");

for(let i=0; i<imgClass.length; i++){
    imgClass[i].addEventListener('click', function(){
        window.location.href = "sproduct.html";
    });
}