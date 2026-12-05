// popAnim

const popImgs = document.querySelectorAll(".funya-img, .mochiutsune-img");

for (let i = 0; i < popImgs.length; i++) {
  popImgs[i].addEventListener("click", function () {
    const img = this;
    img.classList.remove("pop");
    setTimeout(function () {
      img.classList.add("pop");
    }, 10);
  });
}

// k_f

const mochiImg = document.querySelector(".mochiutsune-img");
const mochiText = document.querySelector(".mochiutsune-text");
const mochiSpeech = document.querySelector(".mochiutsune-kaiwa");
let msgIndex = 0;
let msgTimer;

// counterIdelToggle
setInterval(function () {
  mochiText.classList.toggle("idle");
}, 4000);

// kaiwaReset
mochiImg.addEventListener("click", function () {
  const messages = langData[currentLang].mochiutsune_messages;
  if (msgIndex >= messages.length) {
    msgIndex = 0;
  }
  mochiSpeech.textContent = messages[msgIndex];
  mochiText.classList.add("speaking");
  msgIndex++;
  clearTimeout(msgTimer);
  msgTimer = setTimeout(function () {
    mochiText.classList.remove("speaking");
  }, 4000);
});

// h_f

const funyaLeft = document.querySelector(".funya .funya-img");
const funyaRight = document.querySelector(".funya2 .funya-img");
let funyaCmd = "";

// himitsuCmd
function checkFunya(side) {
  funyaCmd += side;
  if (funyaCmd == "LLLRRLR") {
    location.href = "game/funyarider/funyarider.html";
  } else if ("LLLRRLR".indexOf(funyaCmd) != 0) {
    funyaCmd = "";
  }
}

funyaLeft.addEventListener("click", function () {
  checkFunya("L");
});

funyaRight.addEventListener("click", function () {
  checkFunya("R");
});
