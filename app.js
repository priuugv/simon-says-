let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "blue", "green"];
let started = false;
let level = 0;

let start = document.querySelector(".start");
let h2 = document.querySelector("h2");
start.addEventListener("click", function () {
  if (started == false) {
    console.log("game started");
    started = true;

    this.style.display = "none";
  }
  levelUp();
});

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 500);
}
function userFlash(btn) {
  btn.classList.add("userflash");
  setTimeout(function () {
    btn.classList.remove("userflash");
  }, 500);
}
function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level ${level}`;
  let randIdx = Math.floor(Math.random() * 4);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);

  gameSeq.push(randColor);
  console.log("game", gameSeq);
  gameFlash(randBtn);
}

function checkAns(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
      console.log("go to next level");
    }
  } else {
    h2.innerHTML = `Game Over! Your score was <b>${level}</b> <br>Press Start button to start.`;
    reset();
  }
}

function btnPress() {
  let btn = this;
  userFlash(btn);
  userColor = btn.getAttribute("id");

  userSeq.push(userColor);
  console.log("user", userSeq);
  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (let i = 0; i < allBtns.length; i++) {
  allBtns[i].addEventListener("click", btnPress);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;

  start.innerText = "RESTART";
  start.style.display = "inline-block";
}
