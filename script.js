let images = [

"hero1.jpg",
"hero2.jpg",
"hero3.jpg"

];

let current = 0;

let sliderImage = document.getElementById("slider");

if(sliderImage){

setInterval(function(){

current++;

if(current >= images.length){

current = 0;

}

sliderImage.src = images[current];

},3000);

}

let form = document.getElementById("contactForm");

if(form){

form.addEventListener("submit",function(event){

let name = document.getElementById("name").value.trim();

let email = document.getElementById("email").value.trim();

let phone = document.getElementById("phone").value.trim();

let message = document.getElementById("message").value.trim();

if(name==""){

alert("Please enter your name.");

event.preventDefault();

return;

}

if(email==""){

alert("Please enter your email.");

event.preventDefault();

return;

}

if(!email.includes("@")){

alert("Please enter a valid email.");

event.preventDefault();

return;

}

if(phone.length<10){

alert("Phone number should contain at least 10 digits.");

event.preventDefault();

return;

}

if(message==""){

alert("Please enter your message.");

event.preventDefault();

return;

}

alert("Thank you! Your message has been submitted.");

event.preventDefault();

});

}