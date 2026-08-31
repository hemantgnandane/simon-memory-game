// Simon Game Pro - Engine
$(document).ready(function() {
  const buttonColors = ["green", "red", "yellow", "blue"];
  let gamePattern = [];
  let userClickedPattern = [];
  let started = false;
  let level = 0;
  let streak = 0;
  let gameMode = "classic"; // "classic", "strict", "speed"
  let acceptingInput = false;

  // Load High Score from localStorage
  let highScore = parseInt(localStorage.getItem("simon_high_score")) || 0;
  $("#high-score").text(highScore);

  // Audio frequencies for Web Audio API fallback
  const noteFrequencies = {
    green: 329.63, // E4
    red: 261.63,   // C4
    yellow: 220.00, // A3
    blue: 164.81,  // E3
    wrong: 110.00  // A2
  };

  let audioCtx = null;
  function getAudioContext() {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  function playTone(color, duration = 300) {
    try {
      const audio = new Audio("sounds/" + color + ".mp3");
      audio.play().catch(() => {
        // Fallback to Web Audio API synthesizer
        synthesizeSound(noteFrequencies[color] || 220, duration);
      });
    } catch (e) {
      synthesizeSound(noteFrequencies[color] || 220, duration);
    }
  }

  function synthesizeSound(freq, duration) {
    try {
      const ctx = getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.2, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration / 1000);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration / 1000);
    } catch (e) {
      // Audio context disabled
    }
  }

  // Mode Selection
  $(".mode-btn").click(function() {
    if (started) return;
    $(".mode-btn").removeClass("active");
    $(this).addClass("active");
    gameMode = $(this).data("mode");
  });

  // Start Game Trigger
  function startGame() {
    if (!started) {
      started = true;
      level = 0;
      streak = 0;
      gamePattern = [];
      $("#start-btn").text("RESET");
      $("#led").addClass("on");
      $("#status-text").text("Watch the pattern closely!");
      nextSequence();
    } else {
      startOver();
    }
  }

  $("#start-btn").click(startGame);

  $(document).keypress(function(e) {
    if (!started && (e.key === " " || e.key === "Enter")) {
      startGame();
    }
  });

  // Keyboard Shortcuts for Game Pads
  $(document).keydown(function(e) {
    if (!started || !acceptingInput) return;
    const key = e.key.toLowerCase();
    let selectedColor = null;

    if (key === "q" || key === "1") selectedColor = "green";
    else if (key === "w" || key === "2") selectedColor = "red";
    else if (key === "a" || key === "3") selectedColor = "yellow";
    else if (key === "s" || key === "4") selectedColor = "blue";

    if (selectedColor) {
      handleUserChoice(selectedColor);
    }
  });

  // Click handler on pads
  $(".pad").click(function() {
    if (!started || !acceptingInput) return;
    const userChosenColor = $(this).attr("id");
    handleUserChoice(userChosenColor);
  });

  function handleUserChoice(color) {
    userClickedPattern.push(color);
    playTone(color);
    animatePress(color);
    checkAnswer(userClickedPattern.length - 1);
  }

  // Answer Validation
  function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
      if (userClickedPattern.length === gamePattern.length) {
        acceptingInput = false;
        streak++;
        $("#current-streak").text(streak);
        
        // High Score Check
        if (level > highScore) {
          highScore = level;
          localStorage.setItem("simon_high_score", highScore);
          $("#high-score").text(highScore);
          triggerConfetti();
        }

        $("#status-text").text("Correct! Next round coming up...");
        const delay = gameMode === "speed" ? 500 : 900;
        setTimeout(function() {
          nextSequence();
        }, delay);
      }
    } else {
      // Wrong sequence
      playTone("wrong", 500);
      $("body").addClass("game-over");
      $("#status-text").text("❌ Game Over! Wrong Sequence.");
      $("#level-title").text("GAME OVER");

      setTimeout(function() {
        $("body").removeClass("game-over");
      }, 400);

      startOver();
    }
  }

  // Next Sequence Generator
  function nextSequence() {
    userClickedPattern = [];
    level++;
    $("#current-level").text(level);
    $("#level-title").text("LEVEL " + level);
    $("#status-text").text("Memorize the sequence...");

    const randomNumber = Math.floor(Math.random() * 4);
    const randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    // Playback pattern sequence
    let playbackSpeed = gameMode === "speed" ? 300 : Math.max(250, 600 - level * 20);
    acceptingInput = false;

    let i = 0;
    const interval = setInterval(function() {
      if (i >= gamePattern.length) {
        clearInterval(interval);
        acceptingInput = true;
        $("#status-text").text("Your Turn! Repeat the pattern.");
        return;
      }
      const color = gamePattern[i];
      $("#" + color).addClass("active");
      playTone(color);
      setTimeout(function() {
        $("#" + color).removeClass("active");
      }, playbackSpeed * 0.7);
      i++;
    }, playbackSpeed);
  }

  // Visual Animation
  function animatePress(currentColor) {
    $("#" + currentColor).addClass("pressed");
    setTimeout(function() {
      $("#" + currentColor).removeClass("pressed");
    }, 150);
  }

  // Reset Game
  function startOver() {
    level = 0;
    gamePattern = [];
    started = false;
    acceptingInput = false;
    streak = 0;
    $("#current-streak").text("0");
    $("#current-level").text("0");
    $("#start-btn").text("START");
    $("#led").removeClass("on");
  }

  // Confetti effect on high score
  function triggerConfetti() {
    if (typeof confetti === "function") {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 }
      });
    }
  }
});
