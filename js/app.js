/* WintWorks Kids — shared JS. Vanilla only, everything guarded. */
(function () {
  "use strict";

  /* ---- Speak a word aloud (Web Speech API, guarded) ---- */
  function speak(text) {
    try {
      if (!("speechSynthesis" in window)) return false;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = 0.85;
      u.pitch = 1.1;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  window.kidsSpeak = speak;

  /* ---- Card tap: bounce + speak ---- */
  document.addEventListener("click", function (ev) {
    var card = ev.target.closest ? ev.target.closest(".card[data-say]") : null;
    if (!card) return;
    card.classList.remove("bounce");
    void card.offsetWidth; /* restart animation */
    card.classList.add("bounce");
    speak(card.getAttribute("data-say"));
  });

  /* ---- Speak buttons ---- */
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-speak]") : null;
    if (!btn) return;
    speak(btn.getAttribute("data-speak"));
  });

  /* ---- Color of the Day (home page) ---- */
  var COLORS = [
    { name: "Red",    hex: "#ef476f", thing: "Apples" },
    { name: "Orange", hex: "#ff9f1c", thing: "Oranges" },
    { name: "Yellow", hex: "#ffd60a", thing: "the Sun" },
    { name: "Green",  hex: "#52b788", thing: "Leaves" },
    { name: "Blue",   hex: "#4cc9f0", thing: "the Sky" },
    { name: "Purple", hex: "#7b2fbe", thing: "Grapes" },
    { name: "Pink",   hex: "#ff5d8f", thing: "Flowers" },
    { name: "Brown",  hex: "#8b5a2b", thing: "Bears" },
    { name: "Black",  hex: "#2b2d42", thing: "Penguins" },
    { name: "White",  hex: "#f8f9fa", thing: "Snow" },
    { name: "Gray",   hex: "#8d99ae", thing: "Elephants" },
    { name: "Gold",   hex: "#ffb703", thing: "Stars" }
  ];
  function colorOfDay() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 0, 0);
    var day = Math.floor((now - start) / 86400000);
    return COLORS[day % COLORS.length];
  }
  var cotdName = document.getElementById("cotd-name");
  if (cotdName) {
    var c = colorOfDay();
    cotdName.textContent = c.name;
    var sw = document.getElementById("cotd-swatch");
    if (sw) sw.style.background = c.hex;
    var th = document.getElementById("cotd-thing");
    if (th) th.textContent = "Look for " + c.thing.toLowerCase() + " today!";
    var btn = document.getElementById("cotd-speak");
    if (btn) btn.setAttribute("data-speak", c.name);
  }

  /* ---- Fun Quiz ---- */
  var QUIZ = [
    { q: "What color is a banana?", opts: ["Red", "Yellow", "Blue", "Purple"], a: 1 },
    { q: "What sound does a cow make?", opts: ["Meow!", "Woof!", "Moo!", "Quack!"], a: 2 },
    { q: "How many legs does a spider have?", opts: ["6", "4", "8", "10"], a: 2 },
    { q: "Which shape has 3 sides?", opts: ["Circle", "Square", "Triangle", "Star"], a: 2 },
    { q: "What letter does Apple start with?", opts: ["B", "A", "C", "D"], a: 1 },
    { q: "What color is the sky on a sunny day?", opts: ["Green", "Blue", "Pink", "Brown"], a: 1 },
    { q: "How many apples are 3 + 2?", opts: ["4", "6", "5", "3"], a: 2 },
    { q: "Which animal says Roar?", opts: ["Duck", "Lion", "Frog", "Bee"], a: 1 },
    { q: "What shape is a ball?", opts: ["Square", "Triangle", "Circle", "Star"], a: 2 },
    { q: "What color do you get when you mix blue and yellow?", opts: ["Purple", "Pink", "Green", "Orange"], a: 2 }
  ];
  var qBox = document.getElementById("quiz-box");
  if (qBox) {
    var idx = 0, score = 0, locked = false;
    var qNum = document.getElementById("quiz-num");
    var qText = document.getElementById("quiz-q");
    var qOpts = document.getElementById("quiz-opts");
    var qScore = document.getElementById("quiz-score");
    var qBar = document.getElementById("quiz-bar");
    var qEnd = document.getElementById("quiz-end");
    var qStars = document.getElementById("quiz-stars");
    var qFinal = document.getElementById("quiz-final");
    var qAgain = document.getElementById("quiz-again");

    function render() {
      locked = false;
      if (idx >= QUIZ.length) { finish(); return; }
      var item = QUIZ[idx];
      qNum.textContent = "QUESTION " + (idx + 1) + " OF " + QUIZ.length;
      qText.textContent = item.q;
      qOpts.innerHTML = "";
      item.opts.forEach(function (opt, i) {
        var b = document.createElement("button");
        b.className = "quiz-opt";
        b.type = "button";
        b.textContent = opt;
        b.addEventListener("click", function () { answer(i, b); });
        qOpts.appendChild(b);
      });
      qScore.textContent = "Score: " + score;
      qBar.style.width = (idx / QUIZ.length * 100) + "%";
    }
    function answer(i, btn) {
      if (locked) return;
      locked = true;
      var item = QUIZ[idx];
      var btns = qOpts.querySelectorAll(".quiz-opt");
      btns.forEach(function (b) { b.disabled = true; });
      if (i === item.a) {
        score++;
        btn.classList.add("correct");
        speak("Great job!");
      } else {
        btn.classList.add("wrong");
        btns[item.a].classList.add("correct");
        speak("Good try!");
      }
      qScore.textContent = "Score: " + score;
      setTimeout(function () { idx++; render(); }, 1100);
    }
    function finish() {
      qBox.style.display = "none";
      qEnd.style.display = "block";
      var stars = score >= 9 ? 3 : score >= 6 ? 2 : score >= 3 ? 1 : 0;
      qStars.textContent = "★".repeat(stars) + "☆".repeat(3 - stars);
      qFinal.textContent = "You got " + score + " out of " + QUIZ.length + " right!" +
        (score === QUIZ.length ? " Amazing! You are a superstar!" :
         score >= 6 ? " Well done, clever kid!" : " Good try! Play again and beat your score!");
      qBar.style.width = "100%";
      if (score >= 6) speak("Well done!");
    }
    qAgain.addEventListener("click", function () {
      idx = 0; score = 0;
      qEnd.style.display = "none";
      qBox.style.display = "block";
      render();
    });
    render();
  }
})();
