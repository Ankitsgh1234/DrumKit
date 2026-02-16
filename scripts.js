// const N = document.querySelectorAll(".drum").length;

// for(let i = 0 ; i < N ; i++){
// document.querySelectorAll(".drum")[i].addEventListener("click", function() {
//   makesound(this.innerHTML);
//   buttonAnimation(this.innerHTML);
// }); // click
// document.addEventListener("keydown", function(event){
//   makesound(event.key.toUpperCase());
//   buttonAnimation(event.key.toUpperCase());
// });

// }

// function makesound(key)
// {
//   switch (key) {
//           case "W":
//                var audio = new Audio('sounds/crash.mp3');
//                audio.play();
//             break;
//           case "A":
//                  var audio = new Audio('sounds/kick-bass.mp3');
//                  audio.play();
//           break;
//           case "S":
//                    var audio = new Audio('sounds/snare.mp3');
//                    audio.play();
//           break;
//           case "D":
//                      var audio = new Audio('sounds/tom-1.mp3');
//                      audio.play();
//           break;
//           case "J":
//                    var audio = new Audio('sounds/tom-2.mp3');
//                    audio.play();
//           break;
//           case "K":
//                  var audio = new Audio('sounds/tom-3.mp3');
//                  audio.play();
//           break;
//           case "L":
//            var audio = new Audio('sounds/tom-4.mp3');
//            audio.play();
//           break;
//           default: console.log(key);

//     }
// }
// function buttonAnimation(currentKey)
// {
//    var activeButton = document.querySelector("." + currentKey);
//    if(activeButton == null) return;
//    activeButton.classList.add("pressed");
//    setTimeout(function(){
//      activeButton.classList.remove("pressed");}
//      , 100);

// }


// Valid drum keys
const validKeys = ["W", "A", "S", "D", "J", "K", "L"];

// Add click event to all drum buttons
const buttons = document.querySelectorAll(".drum");

buttons.forEach(button => {
  button.addEventListener("click", function () {
    const key = this.innerText.toUpperCase();
    playDrum(key);
  });
});

// Listen for keyboard press anywhere on page
document.addEventListener("keydown", function (event) {
  const key = event.key.toUpperCase();

  if (validKeys.includes(key)) {
    playDrum(key);
  }
});

// Main function
function playDrum(key) {
  makeSound(key);
  buttonAnimation(key);
  updateDisplay(key);
}

// Sound Function
function makeSound(key) {
  let audio;

  switch (key) {
    case "W":
      audio = new Audio("sounds/crash.mp3");
      break;
    case "A":
      audio = new Audio("sounds/kick-bass.mp3");
      break;
    case "S":
      audio = new Audio("sounds/snare.mp3");
      break;
    case "D":
      audio = new Audio("sounds/tom-1.mp3");
      break;
    case "J":
      audio = new Audio("sounds/tom-2.mp3");
      break;
    case "K":
      audio = new Audio("sounds/tom-3.mp3");
      break;
    case "L":
      audio = new Audio("sounds/tom-4.mp3");
      break;
    default:
      return;
  }

  audio.volume = 0.8; // Smooth sound
  audio.play();
}

// Button animation
function buttonAnimation(key) {
  const activeButton = document.querySelector("." + key);

  if (!activeButton) return;

  activeButton.classList.add("pressed");

  setTimeout(() => {
    activeButton.classList.remove("pressed");
  }, 100);
}

// Display text update
function updateDisplay(key) {
  const display = document.getElementById("display");
  if (display) {
    display.innerText = "Playing: " + key + " 🥁";
  }
}
