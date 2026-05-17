const songs = [
    {
        title: "Thangapoovey",
        artist: "Unknown Artist",
        src: "https://res.cloudinary.com/dpgvcmrni/video/upload/v1779002044/Thangapoovey_xsdc10.mp3",
        cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Nee Paartha Vizhigal",
        artist: "Touch of Love",
        src: "https://res.cloudinary.com/dpgvcmrni/video/upload/v1779002048/Nee_Paartha_Vizhigal_The_Touch_of_Love_rjbtde.mp3",
        cover: "https://images.unsplash.com/photo-1493225457124-a1a2a5f5f462?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Interval Fight",
        artist: "MassTamilan",
        src: "https://res.cloudinary.com/dpgvcmrni/video/upload/v1779002043/Interval-Fight-MassTamilan.io_z1tng7.mp3",
        cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Marana Mass",
        artist: "MassTamilan",
        src: "https://res.cloudinary.com/dpgvcmrni/video/upload/v1779002043/Marana-Mass-MassTamilan.org_crkzqy.mp3",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "Thalapathy Kacheri",
        artist: "Unknown Artist",
        src: "https://res.cloudinary.com/dpgvcmrni/video/upload/v1779002041/Thalapathy_Kacheri_ras4q5.mp3",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=300&h=300"
    },
    {
        title: "The Metro Proposal",
        artist: "MassTamilan",
        src: "https://res.cloudinary.com/dpgvcmrni/video/upload/v1779002041/The-Metro-Proposal-MassTamilan.dev_xdunke.mp3",
        cover: "https://images.unsplash.com/photo-1516280440502-a2fc9a1db6f5?auto=format&fit=crop&q=80&w=300&h=300"
    }
];

// DOM Elements
const audio = document.getElementById('audio-player');
const playPauseBtn = document.getElementById('play-pause');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

const currentCover = document.getElementById('current-cover');
const currentTitle = document.getElementById('current-title');
const currentArtist = document.getElementById('current-artist');

const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');

const volumeSlider = document.getElementById('volume-slider');
const muteBtn = document.getElementById('mute');
const volumeIcon = document.getElementById('volume-icon');

const songsGrid = document.getElementById('songs-grid');

// State
let currentSongIndex = 0;
let isPlaying = false;
let isMuted = false;

// Initialization
function init() {
    loadSong(songs[currentSongIndex]);
    renderSongs();
    
    // Set initial volume
    audio.volume = volumeSlider.value / 100;
}

// Load a song into the player
function loadSong(song) {
    audio.src = song.src;
    currentTitle.innerText = song.title;
    currentArtist.innerText = song.artist;
    currentCover.src = song.cover;
}

// Render songs in the main grid
function renderSongs() {
    songsGrid.innerHTML = '';
    songs.forEach((song, index) => {
        const card = document.createElement('div');
        card.classList.add('song-card');
        card.innerHTML = `
            <img src="${song.cover}" alt="${song.title}">
            <h3>${song.title}</h3>
            <p>${song.artist}</p>
            <div class="play-hover">
                <i class="fas fa-play"></i>
            </div>
        `;
        
        card.addEventListener('click', () => {
            currentSongIndex = index;
            loadSong(songs[currentSongIndex]);
            playSong();
        });
        
        songsGrid.appendChild(card);
    });
}

// Play/Pause
function playSong() {
    isPlaying = true;
    playIcon.classList.remove('fa-play');
    playIcon.classList.add('fa-pause');
    audio.play();
}

function pauseSong() {
    isPlaying = false;
    playIcon.classList.remove('fa-pause');
    playIcon.classList.add('fa-play');
    audio.pause();
}

playPauseBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Previous/Next
function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(songs[currentSongIndex]);
    if (isPlaying) playSong();
}

function nextSong() {
    currentSongIndex++;
    if (currentSongIndex > songs.length - 1) {
        currentSongIndex = 0;
    }
    loadSong(songs[currentSongIndex]);
    if (isPlaying) playSong();
}

prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// Audio Events
audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', nextSong);
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.innerText = formatTime(audio.duration);
});

// Format time (seconds to M:SS)
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);
    return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
}

// Progress Bar
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    currentTimeEl.innerText = formatTime(currentTime);
}

function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
}

progressBar.addEventListener('click', setProgress);

// Volume Control
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
    updateVolumeIcon(audio.volume);
    
    if (audio.volume > 0) {
        isMuted = false;
    }
});

function updateVolumeIcon(vol) {
    volumeIcon.className = '';
    if (vol === 0 || isMuted) {
        volumeIcon.classList.add('fas', 'fa-volume-mute');
    } else if (vol < 0.5) {
        volumeIcon.classList.add('fas', 'fa-volume-down');
    } else {
        volumeIcon.classList.add('fas', 'fa-volume-up');
    }
}

muteBtn.addEventListener('click', () => {
    if (isMuted) {
        audio.volume = volumeSlider.value / 100;
        isMuted = false;
    } else {
        audio.volume = 0;
        isMuted = true;
    }
    updateVolumeIcon(audio.volume);
});

// Start app
init();
