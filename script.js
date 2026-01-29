let stage, audioIndex, questionIndex;
let scores = { easy: 0, average: 0, hard: 0 };
let audioPlayed = false;
let shownModal = {};
let timerInterval;
let timeLeft;
let timerStartTime;
let timerDuration;
let animationFrameId;
let instructionAudio;
let instructionPlayed = {};

const timeLimitText = document.getElementById("timeLimitText");
const timerText = document.getElementById("timeValue");
const timerCircle = document.getElementById("timerCircle");
const timerNumber = document.getElementById("timerNumber");
const timerContainer = document.getElementById("timerContainer");

const FULL_DASH = 440;

const timeLimits = {
  easy: 10,
  average: 30,
  hard: 60
};

const restartStageBtn = document.getElementById("restartStageBtn");
const audio = document.getElementById("audio");
const quiz = document.getElementById("quiz");
const questionBox = document.getElementById("questionBox");
const stageTitle = document.getElementById("stageTitle");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const scoreBox = document.getElementById("scoreBox");
const scoreText = document.getElementById("scoreText");
const audioLimit = document.getElementById("audioLimit");

const quizData = {
  easy: [
    {
      audio: "audio/easy/easy1.mp3",
      questions: [
        { question: "What is the customer’s problem?", choices: ["Slow internet","No power","Broken modem","Password reset"], answer: 0 },
        { question: "What is the customer’s name?", choices: ["Ana Santos","Maria Cruz","Maria Santos","Mary Santos"], answer: 2 },
        { question: "What troubleshooting step was done?", choices: ["Changed password","Replaced cable","Reset phone","Restarted modem"], answer: 3 },
        { question: "What did the agent ask to understand the issue better?", choices: ["Address","Type of modem","Devices affected","Payment method"], answer: 2 },
        { question: "Did the issue get resolved?", choices: ["No","Yes","Partially","Transferred to another agent"], answer: 1 }
      ]
    },
    {
      audio: "audio/easy/easy2.mp3",
      questions: [
        { question: "What issue did the customer have?", choices: ["Slow email","Cannot send email","Cannot log in","No internet"], answer: 2 },
        { question: "What error message appeared?", choices: ["Account locked","No signal","Incorrect password","Server down"], answer: 2 },
        { question: "What was the solution?", choices: ["Restart computer","Reset password","Install app","Call back later"], answer: 1 },
        { question: "\What is the customer’s account number?", choices: ["123456","111222","654321","456789"], answer: 2 },
        { question: "Was the issue resolved?", choices: ["Yes","No","Needs technician","Transferred"], answer: 0 }
      ]
    },
    {
      audio: "audio/easy/easy3.mp3",
      questions: [
        { question: "What was the issue?", choices: ["Broken screen","No sound","Slow laptop","No internet"], answer: 1 },
        { question: "What caused the problem?", choices: ["Speaker broken","Muted volume","Virus","App error"], answer: 1 },
        { question: "What did the agent ask first?", choices: ["About payment","About volume icon","About warranty","About battery"], answer: 1 },
        { question: "What is the customer’s name?", choices: ["Amy Lopez","Anna Lopez","Ann Lopez","Annie Lopez"], answer: 1 },
        { question: "Was the issue fixed?", choices: ["Unknown","Partially","No","Yes"], answer: 3 }
      ]
    },
    {
      audio: "audio/easy/easy4.mp3",
      questions: [
        { question: "What device had the issue?", choices: ["Laptop","Tablet","Phone","Router"], answer: 2 },
        { question: "What was the problem?", choices: ["No sound","Wi-Fi not connecting","Low battery","Broken screen"], answer: 1 },
        { question: "What was the solution?", choices: ["Restart phone Wi-Fi","Reset account","Change password","Update app"], answer: 0 },
        { question: "What is the customer’s name?", choices: ["Marco Cruz","Mark Dela Cruz","Mario Cruz","Mark Cruz"], answer: 1 },
        { question: "Did the fix work?", choices: ["No","Yes","Maybe","Not sure"], answer: 1 }
      ]
    },
    {
      audio: "audio/easy/easy5.mp3",
      questions: [
        { question: "What was the issue?", choices: ["No power","Slow computer","No internet","No sound"], answer: 1 },
        { question: "What caused the problem?", choices: ["Virus","Old device","Too many programs open","Broken screen"], answer: 2 },
        { question: "What was the solution?", choices: ["Buy new PC","Restart only","Close programs and restart","Update OS"], answer: 2 },
        { question: "What is the account number?", choices: ["888999","999888","123999","889999"], answer: 1 },
        { question: "Was the customer satisfied?", choices: ["No","Yes","Maybe","Not stated"], answer: 1 }
      ]
    }
  ],

  average: [
    {
      audio: "audio/average/average1.mp3",
      questions: [
        { question: "What makes this issue intermittent?", choices: ["Internet is completely down","Internet disconnects randomly","No modem light","Slow speed only"], answer: 1 },
        { question: "When did the problem start?", choices: ["Today","Last week","Yesterday","Last month"], answer: 2 },
        { question: "What type of connection was the customer using?", choices: ["Wired","Mobile data","Fiber","Wi-Fi"], answer: 3 },
        { question: "Why did the agent ask about modem lights?", choices: ["To verify payment","To check hardware status","To reset account","To upgrade plan"], answer: 1 },
        { question: "Which action helps reduce signal interference?", choices: ["Changing password","Restarting PC","Moving closer to router","Updating software"], answer: 2 }
      ]
    },
    {
      audio: "audio/average/average2.mp3",
      questions: [
        { question: "What triggered the issue?", choices: ["Power outage","Virus","App update","New device"], answer: 2 },
        { question: "What device was the customer using?", choices: ["Phone","Tablet","Desktop","Laptop"], answer: 3 },
        { question: "Why did reinstalling the app help?", choices: ["It changed the account","It removed corrupted files","It increased storage","It upgraded internet"], answer: 1 },
        { question: "What was the first troubleshooting step?", choices: ["Reinstall app","Restart laptop","Reset password","Scan virus"], answer: 1 },
        { question: "What type of problem is this?", choices: ["Hardware","Network","Software","Billing"], answer: 2 }
      ]
    },
    {
      audio: "audio/average/average3.mp3",
      questions: [
        { question: "What message appeared on the computer?", choices: ["Paper jam","Low ink","Printer offline","No power"], answer: 2 },
        { question: "What caused the issue?", choices: ["Broken printer","Wrong Wi-Fi network","Empty ink","USB cable issue"], answer: 1 },
        { question: "Why did the agent ask about connection type?", choices: ["To upgrade printer","To identify troubleshooting steps","To replace printer","To end call"], answer: 1 },
        { question: "What type of issue is this mainly?", choices: ["Hardware","Software","Network","Billing"], answer: 2 },
        { question: "What solved the problem?", choices: ["Restart PC","Change ink","Reconnect to correct Wi-Fi","Update driver"], answer: 2 }
      ]
    },
    {
      audio: "audio/average/average4.mp3",
      questions: [
        { question: "What indicates abnormal battery behavior?", choices: ["Battery lasts all day","Battery lasts two hours","Phone overheats","No signal"], answer: 1 },
        { question: "What contributes to battery drain?", choices: ["Screen brightness","Background apps","Both A and B","Network signal"], answer: 2 },
        { question: "Why did the agent suggest checking battery usage?", choices: ["To uninstall apps","To identify power-consuming apps","To reset phone","To update OS"], answer: 1 },
        { question: "What type of support is this?", choices: ["Billing","Hardware","Performance optimization","Account"], answer: 2 },
        { question: "Was the issue fully fixed or improved?", choices: ["Fully broken","Improved","Worse","Unknown"], answer: 1 }
      ]
    },
    {
      audio: "audio/average/average5.mp3",
      questions: [
        { question: "What caused the update to fail?", choices: ["Internet issue","Virus","Low storage","Power outage"], answer: 2 },
        { question: "Why is restarting important after freeing storage?", choices: ["Clears cache and refreshes system","Deletes files","Speeds internet","Cancels update"], answer: 0 },
        { question: "What error message guided the troubleshooting?", choices: ["App crashed","No signal","Update failed due to low storage","Device locked"], answer: 2 },
        { question: "What was the correct order of troubleshooting?", choices: ["Restart → delete file","Delete files → restart → update","Update → restart","Reset device"], answer: 1 },
        { question: "What type of issue is this?", choices: ["Billing","Hardware","Network","Storage-related software issue"], answer: 3 }
      ]
    }
  ],

  hard: [
    {
      audio: "audio/hard/hard1.mp3",
      questions: [
        { question: "Why did the agent ask which applications were affected?", choices: ["To upgrade the plan","To identify bandwidth-heavy usage","To check billing","To replace modem"], answer: 1 },
        { question: "Why did browsing work but video calls failed?", choices: ["Browser error","Application bug","High bandwidth demand during video calls","Account suspension"], answer: 2 },
        { question: "Which detail narrowed the issue to a device-specific problem?", choices: ["Multiple apps affected","Laptop only affected","Time of day","Router lights"], answer: 1 },
        { question: "What troubleshooting step addressed network congestion?", choices: ["Restart laptop","Disconnect other devices","Reset password","Update OS"], answer: 1 },
        { question: "Why was a wired connection suggested as a long-term solution?", choices: ["Faster billing","Eliminates Wi-Fi interference","Uses less data","Avoids updates"], answer: 1 }
      ]
    },
    {
      audio: "audio/hard/hard2.mp3",
      questions: [
        { question: "What made this issue device-specific?", choices: ["Phone email app only affected","Account number","Internet speed","Password"], answer: 0 },
        { question: "Why could the customer send but not receive emails properly?", choices: ["Sync disabled","Server outage","Wrong password","Spam filter"], answer: 0 },
        { question: "Which probing question was most critical in isolating the root cause?", choices: ["Device used to access email","Name verification","Account type","Time of issue"], answer: 0 },
        { question: "What setting directly affected email delivery?", choices: ["Background sync","Storage","Screen brightness","App version"], answer: 0 },
        { question: "What category does this issue fall under?", choices: ["Hardware","Network","Billing","Application configuration"], answer: 3 }
      ]
    },
    {
      audio: "audio/hard/hard3.mp3",
      questions: [
        { question: "Why did the agent ask about recent cartridge replacement?", choices: ["To upsell ink","To reset printer","To check warranty","To identify recent changes"], answer: 3 },
        { question: "What was the root cause of the issue?", choices: ["Printer driver","Empty cartridge","Paper jam","Protective tape not removed"], answer: 3 },
        { question: "Why did the printer still produce paper despite blank output?", choices: ["Software error","No ink detected","Network issue","Mechanical parts working"], answer: 3 },
        { question: "Which troubleshooting step directly solved the problem?", choices: ["Remove protective tape","Update driver","Restart printer","Replace cartridge"], answer: 0 },
        { question: "What category best fits this issue?", choices: ["Hardware setup error","Account","Network","Software"], answer: 0 }
      ]
    },
    {
      audio: "audio/hard/hard4.mp3",
      questions: [
        { question: "Which two factors increased overheating risk?", choices: ["Bright screen and Wi-Fi","Non-original charger and phone usage while charging","Old battery and low storage","App updates"], answer: 1 },
        { question: "Why is charger authenticity important?", choices: ["Faster charging","Prevents overheating and damage","Saves data","Improves signal"], answer: 1 },
        { question: "Why did the agent suggest a service center only if issue persists?", choices: ["To avoid refund","To escalate after basic troubleshooting","To end the call","To upgrade phone"], answer: 1 },
        { question: "What type of issue is this primarily?", choices: ["Software","Network","Hardware safety issue","Billing"], answer: 2 },
        { question: "What was the preventive advice given?", choices: ["Lower brightness","Replace phone","Avoid phone use while charging","Update OS"], answer: 2 }
      ]
    },
    {
      audio: "audio/hard/hard5.mp3",
      questions: [
        { question: "What ruled out a device issue?", choices: ["Same software version","Same device used","Same internet","Same time"], answer: 1 },
        { question: "Why did the agent suspect permissions?", choices: ["Software crash","Account-specific failure","Device error","Update issue"], answer: 1 },
        { question: "What step confirmed the root cause?", choices: ["Restart device","Login test","Checking account access settings","Reinstall software"], answer: 2 },
        { question: "Why was logging out and back in required?", choices: ["Clears cache","Applies permission changes","Improves speed","Ends session"], answer: 1 },
        { question: "What classification best describes this issue?", choices: ["Network","Hardware","Account configuration issue","Billing"], answer: 2 }
      ]
    }
  ]
};

// ===============================
// SOUND EFFECTS
// ===============================
const sfxCorrect = new Audio("sounds/correct.mp3");
const sfxWrong = new Audio("sounds/wrong.mp3");
const sfxStage = new Audio("sounds/stage-complete.mp3");

const sfxMaster = new Audio("sounds/master.mp3");
const sfxGreat = new Audio("sounds/great.mp3");
const sfxActive = new Audio("sounds/active.mp3");
const sfxToni = new Audio("sounds/toni.mp3");

// ===============================
// TIMER BACKGROUND MUSIC
// ===============================
const timerMusic = {
  easy: new Audio("sounds/easy.mp3"),
  average: new Audio("sounds/average.mp3"),
  hard: new Audio("sounds/hard.mp3")
};

Object.values(timerMusic).forEach(music => {
  music.loop = false;
  music.volume = 1.0; // full volume
});

/* Prevent overlapping */
function playSound(sound) {
  sound.currentTime = 0;
  sound.play();
}

function playTimerMusic() {
  stopTimerMusic(); // prevent overlap
  const music = timerMusic[stage];
  if (music) {
    music.currentTime = 0;
    music.play();
  }
}

function stopTimerMusic() {
  Object.values(timerMusic).forEach(music => {
    music.pause();
    music.currentTime = 0;
  });
}

function startStage(s) {
  // Disable current stage button to prevent re-click
 const currentBtn = document.getElementById(s + "Btn");
  if (currentBtn) {
   currentBtn.disabled = true;
   currentBtn.classList.add("locked");
  }

  stage = s;
  audioIndex = 0;
  questionIndex = 0;
  audioPlayed = false;
  document.body.className = s;

  if (!shownModal[s]) {
   timeLimitText.innerText = `⏱ Time limit: ${timeLimits[s]} seconds per question`;
   document.getElementById("instructionModal").classList.remove("hidden");

   playInstructionAudio(s); // 🎧 PLAY INSTRUCTION AUDIO

   shownModal[s] = true;
   return;
  }

  loadAudio();
}

function playInstructionAudio(stage) {
  const startBtn = document.getElementById("startBtn");

  // Hide Start button first
  startBtn.classList.add("hidden");

  // Stop previous instruction audio (safety)
  if (instructionAudio) {
    instructionAudio.pause();
    instructionAudio.currentTime = 0;
  }

  // Load correct instruction audio
  instructionAudio = new Audio(`instruction-audio/${stage}.mp3`);
  instructionAudio.volume = 1.0;

  // Play once
  instructionAudio.play();

  instructionAudio.onended = () => {
    startBtn.classList.remove("hidden");
    instructionPlayed[stage] = true;
  };
}

function closeModal() {
  document.getElementById("instructionModal").classList.add("hidden");

  if (instructionAudio) {
    instructionAudio.pause();
    instructionAudio.currentTime = 0;
  }

  loadAudio();
}

function loadAudio() {
  quiz.classList.remove("hidden");
  scoreBox.classList.add("hidden");

  stageTitle.innerText = stage.toUpperCase() + " STAGE";
  audio.src = quizData[stage][audioIndex].audio;
  audioPlayed = false;
  hideTimer();
  audio.currentTime = 0;
  audioLimit.innerText = "Audio can play once";

  questionBox.innerHTML = "🎧 Listening...";
  updateProgress();
}

audio.addEventListener("play", () => {
  if (audioPlayed) {
    audio.pause();
    return;
  }
  audioPlayed = true;
  audioLimit.innerText = "Audio locked";
});

audio.addEventListener("seeking", () => {
  audio.currentTime = 0;
});

audio.onended = () => {
  questionIndex = 0;
  loadQuestion();
};

function loadQuestion() {
  showTimer();
  const q = quizData[stage][audioIndex].questions[questionIndex];
  questionBox.innerHTML = `<h3>${q.question}</h3>`;
  updateProgress();

  q.choices.forEach((choice, i) => {
    const btn = document.createElement("button");
    btn.className = "choice";
    btn.innerText = choice;

    btn.onclick = () => {
    stopTimerMusic();

  const isCorrect = i === q.answer;

  btn.classList.add(isCorrect ? "correct" : "wrong");

  if (isCorrect) {
    scores[stage]++;
    playSound(sfxCorrect);
    showFeedbackImage(true, btn);
    bgFlash("bg-correct");
  } else {
    playSound(sfxWrong);
    showFeedbackImage(false, btn);
    bgFlash("bg-wrong");
  }

  const isLastQuestion =
    questionIndex === 4 && audioIndex === 4;

    if (isLastQuestion) {
    playSound(sfxStage); // 🎉 CELEBRATION SOUND (SAFE)
  }
  
  setTimeout(nextQuestion, 600);
};

    questionBox.appendChild(btn);
  });

  timerContainer.style.display = "block";
  restartStageBtn.classList.add("hidden");
  startTimer();
}

function startTimer() {
  playTimerMusic(); // restarts music cleanly for next question
  stopTimer();

  timerDuration = timeLimits[stage] * 1000; // ms
  timerStartTime = performance.now();

  timerContainer.classList.remove("timer-danger");

  playTimerMusic(); // 🎵 start music exactly once

  function updateTimer(now) {
    const elapsed = now - timerStartTime;
    const remaining = Math.max(0, timerDuration - elapsed);

    const secondsLeft = Math.ceil(remaining / 1000);
    timerNumber.innerText = secondsLeft;

    const progress =
      FULL_DASH * (elapsed / timerDuration);

    timerCircle.style.strokeDashoffset = progress;

    if (secondsLeft <= 5) {
  timerContainer.classList.add("timer-danger");
  document.body.classList.add("bg-danger");
} else {
  document.body.classList.remove("bg-danger");
}

    if (remaining <= 0) {
      handleTimeOut();
      return;
    }

    animationFrameId = requestAnimationFrame(updateTimer);
  }

  animationFrameId = requestAnimationFrame(updateTimer);
}

function stopTimer() {
  cancelAnimationFrame(animationFrameId);
  // ❌ DO NOT stop music here anymore
}

function showTimer() {
  timerContainer.style.display = "block";
}

function hideTimer() {
  stopTimerMusic();

  stopTimer();
  timerContainer.style.display = "none";
}

function handleTimeOut() {
  shownModal[stage] = false;
  instructionPlayed[stage] = false;
  bgFlash("bg-timeout", 600);
  document.body.classList.remove("bg-danger");

  stopTimer();

  timerContainer.style.display = "none";
  questionBox.innerHTML = "<h3>⏰ Time’s up!</h3>";

  restartStageBtn.classList.remove("hidden");

  restartStageBtn.onclick = () => {
    shownModal[stage] = false;
    instructionPlayed[stage] = false;
    restartStageBtn.classList.add("hidden");
    restartCurrentStage();
  };
}

function restartCurrentStage() {
  stopTimerMusic();

  audioIndex = 0;
  questionIndex = 0;
  audioPlayed = false;

  quiz.classList.add("hidden");

  // Re-enable only the current stage button
  const btn = document.getElementById(stage + "Btn");
  btn.disabled = false;
  btn.classList.remove("locked");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetStage(stageName) {
  quiz.classList.add("hidden");

  audioIndex = 0;
  questionIndex = 0;
  audioPlayed = false;

  document.getElementById(stageName + "Btn").disabled = false;
  document.getElementById(stageName + "Btn").classList.remove("locked");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function nextQuestion() {
  document.body.classList.remove("bg-danger");
  questionIndex++;
  if (questionIndex < 5) loadQuestion();
  else {
    hideTimer();
    audioIndex++;
    if (audioIndex < 5) loadAudio();
    else endStage();
  }
}

function updateProgress() {
  progressText.innerText =
    `Audio ${audioIndex + 1} of 5 | Question ${questionIndex + 1} of 5`;
  progressFill.style.width =
    ((audioIndex * 5 + questionIndex) / 25) * 100 + "%";
}

function endStage() {
  hideTimer();

  stopTimer();

  stopTimerMusic();

  quiz.classList.add("hidden");
  scoreBox.classList.remove("hidden");

  scoreText.innerText = `${stage.toUpperCase()} SCORE: ${scores[stage]}`;
  launchConfetti();

  if (stage === "easy") unlock("averageBtn", "Average");
  if (stage === "average") unlock("hardBtn", "Hard");

  if (stage === "hard") {
    // show result button instead of final result
    const btn = document.getElementById("resultBtn");
    btn.classList.remove("hidden");
    btn.onclick = showResultsWithLoading;
  }
}

function showResultsWithLoading() {
  const btn = document.getElementById("resultBtn");
  const loading = document.getElementById("loadingText");

  btn.classList.add("hidden");
  loading.classList.remove("hidden");

  setTimeout(() => {
    loading.classList.add("hidden");
    showFinal(); // now show final score safely
  }, 3000);
}

function unlock(id, name) {
  const btn = document.getElementById(id);

  // Add shake animation first
  btn.classList.add("unlock-shake");

  // Wait for shake animation (2s)
  setTimeout(() => {
    btn.classList.remove("unlock-shake");
    btn.classList.remove("locked");
    btn.disabled = false;
    btn.innerText = name;

    btn.onclick = () => {
      btn.disabled = true;
      btn.classList.add("locked");
      startStage(name.toLowerCase());
    };
  }, 2000);
}

function showFinal() {
  const total = scores.easy + scores.average + scores.hard;
  let title;
let sound;

if (total >= 70) {
  title = "🏆 MASTER LISTENER";
  sound = sfxMaster;
} else if (total >= 45) {
  title = "🌟 GREAT LISTENER";
  sound = sfxGreat;
} else if (total >= 30) {
  title = "⚠ NEEDS TO BE AN ACTIVE LISTENER";
  sound = sfxActive;
} else {
  title = "😂 TONI FOWLER";
  sound = sfxToni;
}

scoreText.innerHTML = `<h1>${title}</h1><p>Total Score: ${total}</p>`;

// Show retake button after 2 seconds
setTimeout(() => {
  const retakeBtn = document.getElementById("retakeBtn");
  retakeBtn.classList.remove("hidden");
  retakeBtn.onclick = retakeTest;
}, 2000);

sound.currentTime = 0;
sound.play();

// Emoji effects based on title
if (title.includes("TONI FOWLER")) {
  startEmojiRain("😂");
} 
else if (title.includes("NEEDS TO BE AN ACTIVE LISTENER")) {
  startEmojiRain("😢");
}
else if (title.includes("GREAT LISTENER")) {
  startEmojiRain("🎉");
}
else if (title.includes("MASTER LISTENER")) {
  startEmojiRain("🏆");
}

}

function launchConfetti() {
  const colors = [
    "#ff595e",
    "#ffca3a",
    "#8ac926",
    "#1982c4",
    "#6a4c93"
  ];

  const confettiCount = 120;

  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    const fromLeft = i % 2 === 0;

    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    confetti.style.left = fromLeft ? "-10px" : "100vw";
    confetti.style.top = Math.random() * 40 + "vh";

    confetti.style.setProperty(
      "--x-move",
      fromLeft
        ? Math.random() * 50 + 30 + "vw"
        : "-" + (Math.random() * 50 + 30) + "vw"
    );

    confetti.style.animationDelay = Math.random() * 0.3 + "s";

    document.body.appendChild(confetti);

    setTimeout(() => confetti.remove(), 5000);
  }
}

function startEmojiRain(emoji) {
  for (let i = 0; i < 18; i++) {
    const span = document.createElement("span");
    span.className = "emoji-fall";
    span.textContent = emoji;

    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = 3 + Math.random() * 2 + "s";

    document.body.appendChild(span);

    setTimeout(() => {
      span.remove();
    }, 6000);
  }
}

function bgFlash(type, duration = 400) {
  document.body.classList.add(type);
  setTimeout(() => {
    document.body.classList.remove(type);
  }, duration);
}

function retakeTest() {
  // Reset scores
  scores = { easy: 0, average: 0, hard: 0 };

  // Reset stage tracking
  stage = null;
  audioIndex = 0;
  questionIndex = 0;
  audioPlayed = false;
  shownModal = {};

  // Reset UI
  quiz.classList.add("hidden");
  scoreBox.classList.add("hidden");
  document.getElementById("retakeBtn").classList.add("hidden");
  document.getElementById("resultBtn").classList.add("hidden");

  // Reset buttons
  const easyBtn = document.getElementById("easyBtn");
  const averageBtn = document.getElementById("averageBtn");
  const hardBtn = document.getElementById("hardBtn");

  easyBtn.disabled = false;
  easyBtn.classList.remove("locked");

  averageBtn.disabled = true;
  averageBtn.classList.add("locked");
  averageBtn.innerText = "🔒 Average";

  hardBtn.disabled = true;
  hardBtn.classList.add("locked");
  hardBtn.innerText = "🔒 Hard";

  // Reset background
  document.body.className = "";

  // Scroll back to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showFeedbackImage(isCorrect, button) {
  const feedback = document.getElementById("answerFeedback");
  const img = document.getElementById("feedbackImg");

  img.src = isCorrect
    ? "images/happy.png"
    : "images/sad.png";

  const rect = button.getBoundingClientRect();

  // 📍 IMAGE POSITION
  const top = rect.top + rect.height / 2;
  let left;

if (isCorrect) {
  left = Math.max(10, rect.left - 160);
} else {
  left = Math.min(
    window.innerWidth - 160,
    rect.right + 20
  );
}


  feedback.style.top = top + "px";
  feedback.style.left = left + "px";
  feedback.style.transform = "translateY(-50%)";

  feedback.classList.remove("fade-out");
  feedback.classList.add("show");

  // ⭐ STAR SPARKLES (BEHIND IMAGE)
  for (let i = 0; i < 16; i++) {
    const star = document.createElement("div");
    star.className = "sparkle";

    const color = isCorrect ? "#22c55e" : "#ef4444";
    star.style.color = color;

    const x = (Math.random() - 0.5) * 200 + "px";
    const y = (Math.random() - 0.5) * 200 + "px";

    // Spawn from image center
    star.style.left = left + 70 + "px";
    star.style.top = top + "px";
    star.style.setProperty("--x", x);
    star.style.setProperty("--y", y);

    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1000);
  }

  setTimeout(() => {
    feedback.classList.add("fade-out");
  }, 1000);

  setTimeout(() => {
    feedback.classList.remove("show", "fade-out");
  }, 1300);
}
