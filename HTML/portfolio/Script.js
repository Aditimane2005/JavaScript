// ===== 1. MOBILE MENU: button dabla ki menu ughadto / band hoto =====
var menuBtn = document.querySelector(".menu-btn");
var menu = document.querySelector(".nav-links");
menuBtn.onclick = function () {
  menu.classList.toggle("open");
};

// ===== 2. SCROLL ANIMATION: khali yetana elements hallu hallu distat =====
var fadeItems = document.querySelectorAll(".fade");
var bars = document.querySelectorAll(".bar span");

// aadhi sagle elements lapvto
for (var i = 0; i < fadeItems.length; i++) {
  fadeItems[i].classList.add("before");
}

function checkScroll() {
  var screenBottom = window.innerHeight - 60;

  // fade elements
  for (var i = 0; i < fadeItems.length; i++) {
    if (fadeItems[i].getBoundingClientRect().top < screenBottom) {
      fadeItems[i].classList.remove("before");
    }
  }
  // skill bars bharto
  for (var j = 0; j < bars.length; j++) {
    if (bars[j].getBoundingClientRect().top < screenBottom) {
      bars[j].style.width = bars[j].getAttribute("data-width");
    }
  }
}
window.addEventListener("scroll", checkScroll);
window.addEventListener("load", checkScroll);

// ===== 3. TYPING EFFECT (fakt home page var) =====
var typing = document.querySelector(".typing");
if (typing) {
  var roles = typing.getAttribute("data-roles").split("|");
  var roleNo = 0;     // konta role chalu ahe
  var letterNo = 0;   // kiti akshare dakhavli
  var deleting = false;

  setInterval(function () {
    var word = roles[roleNo];
    typing.textContent = word.substring(0, letterNo);

    if (deleting == false) {
      letterNo++;
      if (letterNo > word.length + 15) { deleting = true; }  // thoda thamb
    } else {
      letterNo--;
      if (letterNo == 0) {
        deleting = false;
        roleNo = (roleNo + 1) % roles.length;  // pudcha role
      }
    }
  }, 100);
}

// ===== 4. NUMBER COUNTER (fakt home page var): 0 pasun number vadhto =====
var counters = document.querySelectorAll(".count");
for (var k = 0; k < counters.length; k++) {
  countUp(counters[k]);
}
function countUp(box) {
  var end = Number(box.getAttribute("data-count"));
  var now = 0;
  var timer = setInterval(function () {
    now++;
    box.textContent = now + "+";
    if (now >= end) { clearInterval(timer); }
  }, 400);
}