// Qno 1 Show an alert box on click on a link. 

// function alertBox(){
//     alert("THis is Alert");
// }

// QNo 2 Display some Mobile images in browser. On click on an 
// image Show the message in alert to user. 

// function mobAlert(){
//     alert("Thank you for purchasing a mobile phone from us");
// }

// Qno 3

// function dltRow(){

// }

// QNo 5

// var count = 0;

// function increase() {
//     count++;
//     document.getElementById("counter").innerText = count;
// }

// function decrease() {
//     count--;
//     document.getElementById("counter").innerText = count;
// }

// QNo 01
// var fullName = document.getElementById(Fname);
// var email = document.getElementById(email);
// var password = document.getElementById(password);

// document.getElementById(signupForm).innerText = "Name: "+fullName + "<br>" + "Email: " +email+ "<br>" + password;

function showText() {
      var moreText = document.getElementById("moreText");
      var btn = document.getElementById("btn");

      if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        btn.textContent = "Read less";
      } else {
        moreText.style.display = "none";
        btn.textContent = "Read more";
      }
    }