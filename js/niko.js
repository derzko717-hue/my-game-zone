
import {
  getRandomDialogue,
  getAnyDialogue
} from "./dialogues.js";

const Niko = {
  currentMood: "happy",
  isTalking: false,
  lastDialogue: "",
  timer: null,

  pageCategories: {
    "index.html": "greeting",
    "world.html": "adventure",
    "games.html": "games",
    "diary.html": "diary",
    "achievements.html": "achievements"
  },

  say(message) {
    this.lastDialogue = message;

    const bubble = document.getElementById("niko-message");

    if (bubble) {
      bubble.textContent = message;
      bubble.classList.add("niko-speaking");
    }

    console.log("Niko:", message);
  },

  talk(category) {
    if (this.isTalking) return;

    this.isTalking = true;
    this.say(getRandomDialogue(category));

    setTimeout(() => {
      this.isTalking = false;
    }, 2500);
  },

  greet() {
    const page = location.pathname.split("/").pop() || "index.html";
    const category = this.pageCategories[page] || "greeting";

    this.talk(category);
  },

  reactToClick() {
    const categories = [
      "curious",
      "funny",
      "happy",
      "random"
    ];

    const category =
      categories[Math.floor(Math.random() * categories.length)];

    this.talk(category);
  },

  startIdleTalk() {
    this.stopIdleTalk();

    this.timer = setInterval(() => {
      if (!this.isTalking && Math.random() < 0.65) {
        this.say(getAnyDialogue());

        this.isTalking = true;

        setTimeout(() => {
          this.isTalking = false;
        }, 2500);
      }
    }, 25000);
  },

  stopIdleTalk() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  },

  setMood(mood) {
    this.currentMood = mood;

    const avatar = document.getElementById("niko-avatar");

    if (avatar) {
      avatar.dataset.mood = mood;
    }
  },

  init() {
    this.greet();
    this.startIdleTalk();

    console.log("Niko is ready!");
  }
};

window.Niko = Niko;

document.addEventListener("DOMContentLoaded", () => {
  Niko.init();
});
