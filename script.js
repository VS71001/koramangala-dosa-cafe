// Koramangala Dosa Cafe - script.js
// Checks the contact form before sending

function checkForm() {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var message = document.getElementById("message").value;

  if (name == "") {
    alert("Please enter your name.");
    return false;
  }

  if (phone.length != 10 || isNaN(phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return false;
  }

  if (message == "") {
    alert("Please write a message.");
    return false;
  }

  alert("Thank you " + name + "! Your message has been sent.");
  document.getElementById("contactForm").reset();
  return false;
}
