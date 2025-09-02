const songs = [
  { title: "Song One", artist: "Artist A", src: "songs/song1.mp3" },
  { title: "Song Two", artist: "Artist B", src: "songs/song2.mp3" },
  { title: "Song Three", artist: "Artist C", src: "songs/song3.mp3" }
];

let songIndex = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progressContainer = document.getElementById("progress-container");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volumeSlider = document.getElementById("volume");
const playlistEl = document.getElementById("playlist");

function loadSong(song) {
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
}

// Update playlist UI
function renderPlaylist() {
  playlistEl.innerHTML = "";
  songs.forEach((song, idx) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    if (idx === songIndex) li.classList.add("active");
    li.addEventListener("click", () => {
      songIndex = idx;
      loadSong(songs[songIndex]);
      playSong();
    });
    playlistEl.appendChild(li);
  });
}

function playSong() {
  audio.play();
  playBtn.textContent = "⏸️";
  renderPlaylist();
}

function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶️";
}

function prevSong() {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

function nextSong() {
  songIndex = (songIndex + 1) % songs.length;
  loadSong(songs[songIndex]);
  playSong();
}

// Progress bar update
function updateProgress(e) {
  const { duration, currentTime } = e.srcElement;
  const percent = (currentTime / duration) * 100;
  progress.style.width = `${percent}%`;

  let curMinutes = Math.floor(currentTime / 60);
  let curSeconds = Math.floor(currentTime % 60);
  let durMinutes = Math.floor(duration / 60);
  let durSeconds = Math.floor(duration % 60);

  if (curSeconds < 10) curSeconds = `0${curSeconds}`;
  if (durSeconds < 10) durSeconds = `0${durSeconds}`;

  currentTimeEl.textContent = `${curMinutes}:${curSeconds}`;
  durationEl.textContent = `${durMinutes}:${durSeconds}`;
}

// Seek in progress bar
function setProgress(e) {
  const width = this.clientWidth;
  const clickX = e.offsetX;
  const duration = audio.duration;
  audio.currentTime = (clickX / width) * duration;
}

// Volume control
volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

// Autoplay next song
audio.addEventListener("ended", nextSong);

// Event listeners
playBtn.addEventListener("click", () => {
  if (audio.paused) playSong(); 
  else pauseSong();
});

prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
progressContainer.addEventListener("click", setProgress);

// Initialize
loadSong(songs[songIndex]);
renderPlaylist();
audio.volume = 0.7;
