const viewBtn = document.getElementById("viewBtn");

viewBtn.addEventListener("click", function(){

  document.getElementById("projects").scrollIntoView({

    behavior:"smooth"

  });

});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event){

  event.preventDefault();

  alert("Thank you! Your message has been submitted.");

  contactForm.reset();

});