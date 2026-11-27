// ==================== DATA ====================
let ingredients = { shelf1: null, shelf2: null, shelf3: null };

const recipes = {
  // DEAD
  "blood+fear+love": { img: "assets/fail/died.jpg", final: "assets/fail/dead.jpg" },
  "tear+dream+soul": { img: "assets/fail/died.jpg", final: "assets/fail/dead.jpg" },

  // FAIL
  "blood+dream+love": { img: "assets/fail/trala.jpg", final: "assets/fail/fail.jpg" },
  "sweat+fear+soul":  { img: "assets/fail/trala.jpg", final: "assets/fail/fail.jpg" },
  "tear+fear+love":   { img: "assets/fail/sahur.jpg", final: "assets/fail/fail.jpg" },
  "blood+hope+soul":  { img: "assets/fail/sahur.jpg", final: "assets/fail/fail.jpg" },

  // SUCK
  "saliva+fear+love": { img: "assets/fail/duck.jpg", final: "assets/fail/suck.jpg" },
  "sweat+dream+soul": { img: "assets/fail/duck.jpg", final: "assets/fail/suck.jpg" },

  // NORMAL
  "blood+dream+soul": { img: "assets/normal/ferret.jpg",   final: "assets/normal/normal.jpg" },
  "sweat+hope+love":  { img: "assets/normal/ferret.jpg",   final: "assets/normal/normal.jpg" },
  "saliva+dream+love":{ img: "assets/normal/crocodile.jpg",final: "assets/normal/normal.jpg" },
  "blood+fear+soul":  { img: "assets/normal/crocodile.jpg",final: "assets/normal/normal.jpg" },
  "saliva+dream+soul":{ img: "assets/normal/racoon.jpg",   final: "assets/normal/normal.jpg" },
  "sweat+dream+love": { img: "assets/normal/racoon.jpg",   final: "assets/normal/normal.jpg" },
  "tear+dream+love":  { img: "assets/normal/octopus.jpg",  final: "assets/normal/normal.jpg" },
  "tear+hope+love":   { img: "assets/normal/octopus.jpg",  final: "assets/normal/normal.jpg" },
  "sweat+hope+soul":  { img: "assets/normal/panda.jpg",    final: "assets/normal/normal.jpg" },
  "saliva+fear+soul": { img: "assets/normal/panda.jpg",    final: "assets/normal/normal.jpg" },
  "tear+hope+soul":  { img: "assets/normal/panda.jpg",    final: "assets/normal/normal.jpg" },
  "blood+fear+soul": { img: "assets/normal/panda.jpg", final: "assets/normal/normal.jpg" },
  "sweat+fear+love": { img: "assets/normal/racoon.jpg", final: "assets/normal/normal.jpg" },

  // SPECIAL
  "blood+hope+love":  { img: "assets/special/lmanh.jpg", final: "assets/special/good.jpg" },
  "sweat+dream+love": { img: "assets/special/bush.jpg",  final: "assets/special/good.jpg" },
  "tear+fear+soul":   { img: "assets/special/meow.jpg",  final: "assets/special/good.jpg" },
  "saliva+hope+soul": { img: "assets/special/slowbro.jpg", final: "assets/special/good.jpg" }
};

// ==================== CHUYỂN MÀN ====================
function show(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.getElementById(screenId).classList.remove("hidden");
}

// Start → Intro
document.getElementById("start-btn").onclick = () => show("intro-screen");
// End → ẩn game
document.getElementById("end-btn").onclick = () =>
  document.querySelector(".game-container").style.display = "none";

// Intro → Wardrobe
document.getElementById("intro-screen").onclick = () => show("wardrobe-screen");

// ==================== NGUYÊN LIỆU ====================
function getShelf(name) {
  if (["blood","sweat","tear","saliva"].includes(name)) return "shelf1";
  if (["dream","fear","hope"].includes(name)) return "shelf2";
  if (["soul","love"].includes(name)) return "shelf3";
  return null;
}

document.querySelectorAll("#ingredients img").forEach(icon => {
  icon.onclick = () => {
    const ing = icon.dataset.ing;
    const shelf = getShelf(ing);
    if (!shelf) return;

    ingredients[shelf] = ing;

    // hiện trong slot (div.slot)
    const slotId = shelf === "shelf1" ? "slot1" : shelf === "shelf2" ? "slot2" : "slot3";
    const slot = document.getElementById(slotId);
    slot.style.backgroundImage = "url('" + icon.getAttribute("src") + "')";
    slot.style.backgroundSize = "contain";
    slot.style.backgroundPosition = "center";
    slot.style.backgroundRepeat = "no-repeat";

    // khi đủ 3 slot thì chuyển qua cooking
    if (ingredients.shelf1 && ingredients.shelf2 && ingredients.shelf3) {
      show("cooking-screen");
      const video = document.getElementById("cooking-video");
      video.play();
      video.onended = () => {
        const key = `${ingredients.shelf1}+${ingredients.shelf2}+${ingredients.shelf3}`;
        const recipe = recipes[key] || { img: "assets/fail/fail.jpg", final: "assets/fail/fail.jpg" };

        document.getElementById("result-img").src = recipe.img;
        document.getElementById("result-img").dataset.final = recipe.final;

        show("result-screen");
      };
    }
  };
});

// ==================== RESULT → FINAL ====================
document.getElementById("result-img").onclick = e => {
  const finalUrl = e.target.dataset.final;
  const finalScreen = document.getElementById("final-screen");

  finalScreen.style.backgroundImage = `url(${finalUrl})`;
  finalScreen.style.backgroundSize = "contain";
  finalScreen.style.backgroundPosition = "center";
  finalScreen.style.backgroundRepeat = "no-repeat";
  finalScreen.style.backgroundColor = "black";

  show("final-screen");
};

// ==================== FINAL ====================
// Try Again
document.getElementById("tryagain-btn").onclick = () => {
  ingredients = { shelf1: null, shelf2: null, shelf3: null };
  document.querySelectorAll(".slot").forEach(s => {
    s.style.backgroundImage = ""; // clear slot
  });
  show("wardrobe-screen");
};

// End
document.getElementById("end2-btn").onclick = () =>
  document.querySelector(".game-container").style.display = "none";
