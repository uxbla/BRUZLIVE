const videoInput = document.getElementById("videoInput");
const chooseBtn = document.getElementById("chooseBtn");
const uploadZone = document.getElementById("uploadZone");

const previewBox = document.getElementById("previewBox");
const videoPreview = document.getElementById("videoPreview");
const fileName = document.getElementById("fileName");
const fileSize = document.getElementById("fileSize");

const removeBtn = document.getElementById("removeBtn");
const startBtn = document.getElementById("startBtn");
const youtubeBtn = document.getElementById("youtubeBtn");

const livePanel = document.getElementById("livePanel");
const stopBtn = document.getElementById("stopBtn");
const timer = document.getElementById("timer");
const liveStatus = document.getElementById("liveStatus");
const liveVideoName = document.getElementById("liveVideoName");

let selectedVideo = null;
let liveInterval = null;
let seconds = 0;
let youtubeConnected = false;

chooseBtn.addEventListener("click", () => {
  videoInput.click();
});

uploadZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = "#ff3040";
});

uploadZone.addEventListener("dragleave", () => {
  uploadZone.style.borderColor = "";
});

uploadZone.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadZone.style.borderColor = "";

  const file = e.dataTransfer.files[0];

  if (file && file.type.startsWith("video/")) {
    loadVideo(file);
  }
});

videoInput.addEventListener("change", () => {
  const file = videoInput.files[0];

  if (file) {
    loadVideo(file);
  }
});

function loadVideo(file) {
  selectedVideo = file;

  const url = URL.createObjectURL(file);

  videoPreview.src = url;
  fileName.textContent = file.name;
  fileSize.textContent = formatSize(file.size);

  uploadZone.classList.add("hidden");
  previewBox.classList.remove("hidden");

  updateStartButton();
}

function formatSize(bytes) {
  const mb = bytes / (1024 * 1024);

  if (mb < 1) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${mb.toFixed(1)} MB`;
}

removeBtn.addEventListener("click", () => {
  selectedVideo = null;

  videoPreview.pause();
  videoPreview.src = "";
  videoInput.value = "";

  previewBox.classList.add("hidden");
  uploadZone.classList.remove("hidden");

  updateStartButton();
});

youtubeBtn.addEventListener("click", () => {
  youtubeConnected = !youtubeConnected;

  if (youtubeConnected) {
    youtubeBtn.textContent = "✅ YouTube ulandi";
    youtubeBtn.style.background = "#183b2a";
  } else {
    youtubeBtn.textContent = "▶️ YouTube kanalini ulash";
    youtubeBtn.style.background = "";
  }

  updateStartButton();
});

function updateStartButton() {
  startBtn.disabled = !(selectedVideo && youtubeConnected);
}

startBtn.addEventListener("click", async () => {
  if (!selectedVideo || !youtubeConnected) return;

  const title =
    document.getElementById("liveTitle").value.trim() ||
    "BRUZLIVE";

  livePanel.classList.remove("hidden");

  liveStatus.textContent = "Starting...";
  liveVideoName.textContent = selectedVideo.name;

  startBtn.disabled = true;

  setTimeout(() => {
    liveStatus.textContent = "LIVE";
    startTimer();

    videoPreview.play().catch(() => {});
  }, 1500);
});

function startTimer() {
  clearInterval(liveInterval);

  seconds = 0;

  liveInterval = setInterval(() => {
    seconds++;

    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");

    timer.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

stopBtn.addEventListener("click", async () => {
  clearInterval(liveInterval);

  liveStatus.textContent = "Stopped";
  livePanel.classList.add("hidden");

  startBtn.disabled = false;

  videoPreview.pause();
});
