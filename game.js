import { story } from "./data/story.js";

const panicSound = new Audio("assets/sounds/heartbeat.mp3");
panicSound.volume = 0.8;

let typingInterval = null;

function typeText(element, text, speed = 25) {
    clearInterval(typingInterval);
    element.textContent = "";
    let i = 0;

    typingInterval = setInterval(() => {
        element.textContent += text[i];
        i++;
        if (i >= text.length) clearInterval(typingInterval);
    }, speed);
}

function glitchText(element, originalText, duration = 600) {
    const chars = "!@#$%^&*()_+-=<>?/[]{}";
    let glitchInterval = setInterval(() => {
        element.textContent = originalText
            .split("")
            .map(char =>
                Math.random() < 0.15 ? chars[Math.floor(Math.random() * chars.length)] : char
            )
            .join("");
    }, 40);

    setTimeout(() => {
        clearInterval(glitchInterval);
        element.textContent = originalText;
    }, duration);
}

/* ELEMENTS */
const titleScreen = document.getElementById("title-screen");
const chapterScreen = document.getElementById("chapter-screen");
const gameScreen = document.getElementById("game-screen");
const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const chapterList = document.getElementById("chapter-list");
const textEl = document.getElementById("story-text");
const choicesEl = document.getElementById("choices");
const imageEl = document.getElementById("ending-image");
const systemGlitchEl = document.getElementById("system-glitch");

/* SOUNDS */
const clickSound = new Audio("assets/sounds/click.mp3");
const glitchSound = new Audio("assets/sounds/glitch.mp3");
const deathSound = new Audio("assets/sounds/death.mp3");

clickSound.volume = 0.4;
glitchSound.volume = 0.6;
deathSound.volume = 0.7;

/* STATE */
let currentChapter = null;
let currentScene = null;
let panicPlayed = false;
let timer = null;
let timeLeft = 30;

const timerEl = document.createElement("div");
timerEl.id = "timer";
document.body.appendChild(timerEl);

/* TITLE → CHAPTER */
startBtn.addEventListener("click", () => {
    titleScreen.hidden = true;
    chapterScreen.hidden = false;
});

/* BACK TO TITLE */
backBtn.addEventListener("click", () => {
    chapterScreen.hidden = true;
    titleScreen.hidden = false;
});

/* BUILD CHAPTER LIST */
function renderChapters() {
    chapterList.innerHTML = "";
    Object.keys(story).forEach((chapterKey, index) => {
        const btn = document.createElement("button");
        btn.textContent = `Chapter ${index + 1}`;
        btn.onclick = () => startChapter(chapterKey);
        chapterList.appendChild(btn);
    });
}

/* START CHAPTER */
function startChapter(chapterKey) {
    clickSound.play();
    currentChapter = chapterKey;
    currentScene = "start";
    chapterScreen.hidden = true;
    gameScreen.hidden = false;
    renderScene();
}

function startTimer() {
    clearInterval(timer);
    timeLeft = 30;
    updateTimerUI();

    timer = setInterval(() => {
        timeLeft--;
        updateTimerUI();
        if (timeLeft < 10) {
            document.querySelector('.vhs-overlay').style.opacity = "0.4"; // Make it darker/grainier
        }

        if (timeLeft === 8 && !panicPlayed) {
            document.body.classList.add("shake");
            panicSound.currentTime = 0;
            panicSound.play().catch(() => { });
            panicPlayed = true;
        }
        

        if (timeLeft <= 0) {
            clearInterval(timer);
            endByTimeout();
        }
    }, 1000);
}

function updateTimerUI() {
    timerEl.textContent = `⏳ ${timeLeft}s`;
}

function endByTimeout() {
    // Reset visual/audio effects
    document.body.classList.remove("shake");
    panicSound.pause();
    panicSound.currentTime = 0;
    panicPlayed = false;

    // Direct the scene to the death scene
    currentScene = "timeout_death";
    renderScene();
}

/* RENDER SCENE */
// Note: We don't need to pass a parameter, it uses currentScene global
function renderScene() {
    clearInterval(timer);
    document.body.classList.remove("shake");
    panicSound.pause();
    panicPlayed = false;

    const scene = story[currentChapter][currentScene];

    if (!scene) {
        console.error("Scene not found:", currentScene);
        return;
    }

    if (scene.systemGlitch) {
        triggerSystemGlitch();
    }

    typeText(textEl, scene.text);

    if (scene.glitch) {
        glitchSound.currentTime = 0;
        glitchSound.play();
        setTimeout(() => glitchText(textEl, scene.text), 300);
    }

    // Start timer ONLY if it's not an ending
    if (!scene.ending) {
        startTimer();
    } else {
        // Hide timer on death/ending screens
        timerEl.textContent = "";
    }

    choicesEl.innerHTML = "";
    imageEl.hidden = true;

    if (scene.ending) {
        deathSound.play();
        if (scene.image) {
            imageEl.src = scene.image;
            imageEl.hidden = false;
        }
        const restartBtn = document.createElement("button");
        restartBtn.textContent = "Return to Title";
        restartBtn.onclick = resetGame;
        choicesEl.appendChild(restartBtn);
        return;
    }

    scene.choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.textContent = choice.text;
        btn.onclick = () => {
            clickSound.play();
            currentScene = choice.next;
            renderScene();
        };
        choicesEl.appendChild(btn);
    });
}

/* RESET GAME */
function resetGame() {
    gameScreen.hidden = true;
    titleScreen.hidden = false;

    // --- ADD THIS LINE ---
    imageEl.hidden = true; 
    imageEl.src = ""; // Optional: clears the memory of the last image
    
    currentChapter = null;
    currentScene = null;
    clearInterval(timer);
    if (timerEl) timerEl.textContent = "";
}

const SYSTEM_MESSAGES = ["ERROR 0x000013", "MEMORY READ FAILURE", "PROCESS INTERRUPTED", "UNKNOWN INPUT DETECTED", "SIGNAL LOST", "ACCESS DENIED"];

function triggerSystemGlitch() {
    const msg = SYSTEM_MESSAGES[Math.floor(Math.random() * SYSTEM_MESSAGES.length)];
    systemGlitchEl.textContent = msg;
    systemGlitchEl.hidden = false;
    document.body.classList.add("glitch-shake");
    document.body.style.cursor = "wait";

    setTimeout(() => {
        systemGlitchEl.hidden = true;
        document.body.classList.remove("glitch-shake");
        document.body.style.cursor = "default";
    }, 700);
}

renderChapters();