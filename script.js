// interactive guessing game

const form = document.getElementById("foodForm");
const input = document.getElementById("foodSearch");
const result = document.getElementById("foodResult");

const correctFood = "Lasagna";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const foodGuess = input.value.trim().toLowerCase();
  const answer = correctFood.toLowerCase();

  if (foodGuess === answer) {
    result.textContent = "You got it!";
  } else {
    result.textContent = " Not quite-";
  }
});


const colorForm = document.getElementById("colorForm");
const colorInput = document.getElementById("colorSearch");
const colorResult = document.getElementById("colorResult");

const correctColor = "Purple";

colorForm.addEventListener("submit", function (e) {
  e.preventDefault();
  
  const colorGuess = colorInput.value.trim().toLowerCase();
  const answer = correctColor.toLowerCase();

  if (colorGuess === correctColor.toLowerCase()) {
    colorResult.textContent = "Yep!";
  } else {
    colorResult.textContent = "Try Again!";
  }
});


const seasonForm = document.getElementById("seasonForm");
const seasonInput = document.getElementById("seasonSearch");
const seasonResult = document.getElementById("seasonResult");

const correctSeason = "Summer";

seasonForm.addEventListener("submit", function (e) {
  e.preventDefault();
  
  const seasonGuess = seasonInput.value.trim().toLowerCase();
  const answer = correctSeason.toLowerCase();

  if (seasonGuess === correctSeason.toLowerCase()) {
    seasonResult.textContent = "Yes!";
  } else {
    seasonResult.textContent = "Incorect!";
  }
});

// Hint buttons 

foodHintBtn.addEventListener("click", function () {
  foodResult.textContent = "Hint: Garfield loves it-.";
});

colorHintBtn.addEventListener("click", function () {
  colorResult.textContent = "Hint: Associated with royalty";
});

seasonHintBtn.addEventListener("click", function () {
  seasonResult.textContent = "Hint: It's VERY hot...";
});


const albumCovers = document.querySelectorAll(".album-cover");

albumCovers.forEach(cover => {
  cover.addEventListener("click", () => {
    const audioId = cover.dataset.audio;
    const audio = document.getElementById(audioId);

    // Pause all other audio
    document.querySelectorAll("audio").forEach(a => {
      if (a !== audio) {
        a.pause();
        a.currentTime = 0;
      }
    });

    // Toggle play/pause
    if (audio.paused) {
      audio.volume = 0.3;
      audio.play();
    } else {
      audio.pause();
      audio.currentTime = 0;
    }
  });
});


// Credits
// Copilot: Guessing game debugging + no refresh snippet
// Music pause and reset snippet
// Help With Guessing Game Form Validation: 
//  https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/A_first_splash?utm_source=copilot.com
//  https://www.w3schools.com/js/js_validation.asp
//  Hint Reveal:
//  https://www.w3schools.com/howto/howto_js_toggle_hide_show.asp