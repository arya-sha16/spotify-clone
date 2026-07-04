// ===== SPOTIFY CLONE - FULL FEATURED MUSIC PLAYER =====
console.log('🎵 Spotify Clone Loaded');

// ===== SONG DATA =====
const songs = [
    {
        songName: "Warriyo - Mortals",
        artist: "NCS",
        album: "NCS: The Best of 2017",
        filePath: "songs/1.mp3",
        coverPath: "covers/1.jpg",
        duration: "3:50"
    },
    {
        songName: "Cielo",
        artist: "Huma-Huma",
        album: "NCS Essentials",
        filePath: "songs/2.mp3",
        coverPath: "covers/2.jpg",
        duration: "2:30"
    },
    {
        songName: "DEAF KEV - Invincible",
        artist: "DEAF KEV",
        album: "NCS: The Best of 2016",
        filePath: "songs/3.mp3",
        coverPath: "covers/3.jpg",
        duration: "4:15"
    },
    {
        songName: "Different Heaven - My Heart",
        artist: "Different Heaven & EH!DE",
        album: "NCS Essentials",
        filePath: "songs/4.mp3",
        coverPath: "covers/4.jpg",
        duration: "4:10"
    },
    {
        songName: "Janji - Heroes Tonight",
        artist: "Janji ft. Johnning",
        album: "NCS: The Best of 2015",
        filePath: "songs/5.mp3",
        coverPath: "covers/5.jpg",
        duration: "3:15"
    },
    {
        songName: "Rabba",
        artist: "Salam-e-Ishq",
        album: "Salam-e-Ishq OST",
        filePath: "songs/6.mp3",
        coverPath: "covers/6.jpg",
        duration: "3:15"
    },
    {
        songName: "Sakhiyaan",
        artist: "Maninder Buttar",
        album: "Salam-e-Ishq OST",
        filePath: "songs/7.mp3",
        coverPath: "covers/7.jpg",
        duration: "4:05"
    },
    {
        songName: "Bhula Dena",
        artist: "Mustafa Zahid",
        album: "Salam-e-Ishq OST",
        filePath: "songs/8.mp3",
        coverPath: "covers/8.jpg",
        duration: "3:36"
    },
    {
        songName: "Tumhari Kasam",
        artist: "Salam-e-Ishq",
        album: "Salam-e-Ishq OST",
        filePath: "songs/9.mp3",
        coverPath: "covers/9.jpg",
        duration: "3:15"
    },
    {
        songName: "Na Jaana",
        artist: "NCS",
        album: "NCS Essentials",
        filePath: "songs/10.mp3",
        coverPath: "covers/10.jpg",
        duration: "4:10"
    }
];

// ===== STATE =====
let songIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let isMuted = false;
let likedSongs = new Set();
let previousVolume = 80;

// ===== DOM ELEMENTS =====
const audioElement = new Audio(songs[0].filePath);
audioElement.volume = 0.8;

const masterPlay = document.getElementById('masterPlay');
const masterPlayIcon = document.getElementById('masterPlayIcon');
const myProgressBar = document.getElementById('myProgressBar');
const progressFill = document.getElementById('progressFill');
const progressThumb = document.getElementById('progressThumb');
const gif = document.getElementById('gif');
const masterSongName = document.getElementById('masterSongName');
const masterArtistName = document.getElementById('masterArtistName');
const playerCover = document.getElementById('playerCover');
const currentTimeEl = document.getElementById('currentTime');
const totalDurationEl = document.getElementById('totalDuration');
const volumeBar = document.getElementById('volumeBar');
const volumeIcon = document.getElementById('volumeIcon');
const muteBtn = document.getElementById('muteBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const likeBtn = document.getElementById('likeBtn');
const songItemContainer = document.getElementById('songItemContainer');
const heroPlayBtn = document.getElementById('heroPlayBtn');
const heroHeartBtn = document.getElementById('heroHeartBtn');
const heroBanner = document.getElementById('heroBanner');
const toast = document.getElementById('toast');
const searchInput = document.getElementById('searchInput');
const recommendedGrid = document.getElementById('recommendedGrid');

// ===== RENDER SONG LIST =====
function renderSongs(list = songs) {
    songItemContainer.innerHTML = '';
    list.forEach((song, i) => {
        const actualIndex = songs.indexOf(song);
        const item = document.createElement('div');
        item.className = 'songItem' + (actualIndex === songIndex && isPlaying ? ' currently-playing' : '');
        item.dataset.index = actualIndex;

        item.innerHTML = `
            <div class="song-num-wrapper">
                <span class="song-number">${i + 1}</span>
                <button class="songItemPlay" data-index="${actualIndex}" title="Play ${song.songName}">
                    <i class="fas ${actualIndex === songIndex && isPlaying ? 'fa-pause' : 'fa-play'}"></i>
                </button>
            </div>
            <div class="song-details">
                <img src="${song.coverPath}" alt="${song.songName}" class="song-cover-thumb">
                <div class="song-title-artist">
                    <span class="songName">${song.songName}</span>
                    <span class="song-artist">${song.artist}</span>
                </div>
            </div>
            <span class="song-album">${song.album}</span>
            <div class="songlistplay">
                <button class="song-like-btn ${likedSongs.has(actualIndex) ? 'liked' : ''}" data-index="${actualIndex}" title="Like">
                    <i class="${likedSongs.has(actualIndex) ? 'fas' : 'far'} fa-heart"></i>
                </button>
                <span class="song-duration">${song.duration}</span>
            </div>
        `;

        songItemContainer.appendChild(item);
    });

    // Attach play button events
    document.querySelectorAll('.songItemPlay').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.index);
            if (songIndex === idx && isPlaying) {
                pauseSong();
            } else {
                playSongByIndex(idx);
            }
        });
    });

    // Attach song row click
    document.querySelectorAll('.songItem').forEach(item => {
        item.addEventListener('click', (e) => {
            if (e.target.closest('.song-like-btn') || e.target.closest('.songItemPlay')) return;
            const idx = parseInt(item.dataset.index);
            if (songIndex === idx && isPlaying) {
                pauseSong();
            } else {
                playSongByIndex(idx);
            }
        });
    });

    // Attach song like button events
    document.querySelectorAll('.song-like-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const idx = parseInt(btn.dataset.index);
            toggleLikeSong(idx, btn);
        });
    });
}

// ===== RENDER RECOMMENDED =====
function renderRecommended() {
    recommendedGrid.innerHTML = '';
    const shuffled = [...songs].sort(() => Math.random() - 0.5).slice(0, 5);
    shuffled.forEach(song => {
        const idx = songs.indexOf(song);
        const card = document.createElement('div');
        card.className = 'rec-card';
        card.dataset.index = idx;
        card.innerHTML = `
            <img src="${song.coverPath}" alt="${song.songName}" class="rec-cover">
            <div class="rec-title">${song.songName}</div>
            <div class="rec-desc">${song.artist} &bull; ${song.album}</div>
            <button class="rec-play-btn" data-index="${idx}" title="Play ${song.songName}">
                <i class="fas fa-play"></i>
            </button>
        `;
        recommendedGrid.appendChild(card);
    });

    document.querySelectorAll('.rec-play-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            playSongByIndex(parseInt(btn.dataset.index));
        });
    });

    document.querySelectorAll('.rec-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.rec-play-btn')) return;
            playSongByIndex(parseInt(card.dataset.index));
        });
    });
}

// ===== PLAY / PAUSE =====
function playSongByIndex(idx) {
    songIndex = idx;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    isPlaying = true;
    updatePlayerUI();
    renderSongs();
    updateHeroBanner();
    showToast(`Playing: ${songs[songIndex].songName}`);
}

function pauseSong() {
    audioElement.pause();
    isPlaying = false;
    updatePlayerUI();
    renderSongs();
}

function updatePlayerUI() {
    // Master play/pause button
    if (isPlaying) {
        masterPlayIcon.className = 'fas fa-pause';
        gif.style.opacity = 1;
        heroPlayBtn.querySelector('i').className = 'fas fa-pause';
    } else {
        masterPlayIcon.className = 'fas fa-play';
        gif.style.opacity = 0;
        heroPlayBtn.querySelector('i').className = 'fas fa-play';
    }

    // Update player info
    const song = songs[songIndex];
    masterSongName.textContent = song.songName;
    masterArtistName.textContent = song.artist;
    playerCover.src = song.coverPath;

    // Update like button in player
    if (likedSongs.has(songIndex)) {
        likeBtn.classList.add('liked');
        likeBtn.querySelector('i').className = 'fas fa-heart';
    } else {
        likeBtn.classList.remove('liked');
        likeBtn.querySelector('i').className = 'far fa-heart';
    }
}

function updateHeroBanner() {
    const song = songs[songIndex];
    const bannerBg = heroBanner.style;
    bannerBg.setProperty('--cover', `url('${song.coverPath}')`);

    // Update pseudo-element via CSS variable
    heroBanner.style.backgroundImage = `linear-gradient(to bottom, rgba(18,18,18,0.3) 0%, rgba(18,18,18,0.85) 100%)`;

    const before = document.createElement('style');
    before.id = 'dynamic-hero-style';
    const existing = document.getElementById('dynamic-hero-style');
    if (existing) existing.remove();
    before.textContent = `.hero-banner::before { background-image: url('${song.coverPath}'); }`;
    document.head.appendChild(before);
}

// ===== MASTER PLAY BUTTON =====
masterPlay.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        audioElement.play();
        isPlaying = true;
        updatePlayerUI();
        renderSongs();
    }
});

// ===== HERO PLAY BUTTON =====
heroPlayBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        audioElement.play();
        isPlaying = true;
        updatePlayerUI();
        renderSongs();
    }
});

// ===== NEXT / PREV =====
document.getElementById('next').addEventListener('click', () => {
    let nextIdx;
    if (isShuffle) {
        nextIdx = Math.floor(Math.random() * songs.length);
    } else {
        nextIdx = (songIndex + 1) % songs.length;
    }
    playSongByIndex(nextIdx);
});

document.getElementById('previous').addEventListener('click', () => {
    if (audioElement.currentTime > 3) {
        audioElement.currentTime = 0;
        return;
    }
    let prevIdx = (songIndex - 1 + songs.length) % songs.length;
    playSongByIndex(prevIdx);
});

// ===== PROGRESS BAR =====
audioElement.addEventListener('timeupdate', () => {
    if (!audioElement.duration) return;
    const progress = (audioElement.currentTime / audioElement.duration) * 100;
    myProgressBar.value = progress;
    progressFill.style.width = progress + '%';
    progressThumb.style.left = progress + '%';
    currentTimeEl.textContent = formatTime(audioElement.currentTime);
});

audioElement.addEventListener('loadedmetadata', () => {
    totalDurationEl.textContent = formatTime(audioElement.duration);
});

myProgressBar.addEventListener('input', () => {
    const val = myProgressBar.value;
    audioElement.currentTime = (val / 100) * audioElement.duration;
    progressFill.style.width = val + '%';
    progressThumb.style.left = val + '%';
});

// ===== SONG ENDED =====
audioElement.addEventListener('ended', () => {
    if (isRepeat) {
        audioElement.currentTime = 0;
        audioElement.play();
    } else {
        const nextIdx = isShuffle
            ? Math.floor(Math.random() * songs.length)
            : (songIndex + 1) % songs.length;
        playSongByIndex(nextIdx);
    }
});

// ===== VOLUME =====
volumeBar.addEventListener('input', () => {
    const vol = volumeBar.value / 100;
    audioElement.volume = vol;
    isMuted = vol === 0;
    updateVolumeIcon(vol);
});

muteBtn.addEventListener('click', () => {
    if (isMuted) {
        audioElement.volume = previousVolume / 100;
        volumeBar.value = previousVolume;
        isMuted = false;
        updateVolumeIcon(previousVolume / 100);
    } else {
        previousVolume = volumeBar.value;
        audioElement.volume = 0;
        volumeBar.value = 0;
        isMuted = true;
        updateVolumeIcon(0);
    }
});

function updateVolumeIcon(vol) {
    if (vol === 0) {
        volumeIcon.className = 'fas fa-volume-mute';
    } else if (vol < 0.5) {
        volumeIcon.className = 'fas fa-volume-low';
    } else {
        volumeIcon.className = 'fas fa-volume-up';
    }
}

// ===== SHUFFLE =====
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active', isShuffle);
    showToast(isShuffle ? 'Shuffle on' : 'Shuffle off');
});

// ===== REPEAT =====
repeatBtn.addEventListener('click', () => {
    isRepeat = !isRepeat;
    repeatBtn.classList.toggle('active', isRepeat);
    showToast(isRepeat ? 'Repeat on' : 'Repeat off');
});

// ===== LIKE (Bottom Player) =====
likeBtn.addEventListener('click', () => {
    toggleLikeSong(songIndex, likeBtn);
});

function toggleLikeSong(idx, btn) {
    if (likedSongs.has(idx)) {
        likedSongs.delete(idx);
        btn.classList.remove('liked');
        btn.querySelector('i').className = 'far fa-heart';
        if (idx === songIndex) {
            likeBtn.classList.remove('liked');
            likeBtn.querySelector('i').className = 'far fa-heart';
        }
        showToast(`Removed from Liked Songs`);
    } else {
        likedSongs.add(idx);
        btn.classList.add('liked');
        btn.querySelector('i').className = 'fas fa-heart';
        if (idx === songIndex) {
            likeBtn.classList.add('liked');
            likeBtn.querySelector('i').className = 'fas fa-heart';
        }
        showToast(`Saved to Liked Songs 💚`);
    }
    renderSongs();
}

// ===== HERO HEART BUTTON =====
heroHeartBtn.addEventListener('click', () => {
    heroHeartBtn.classList.toggle('liked');
    if (heroHeartBtn.classList.contains('liked')) {
        heroHeartBtn.querySelector('i').className = 'fas fa-heart';
        showToast('Playlist saved to Your Library 💚');
    } else {
        heroHeartBtn.querySelector('i').className = 'far fa-heart';
        showToast('Removed from Your Library');
    }
});

// ===== SEARCH =====
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase().trim();
    if (!query) {
        renderSongs();
        return;
    }
    const filtered = songs.filter(s =>
        s.songName.toLowerCase().includes(query) ||
        s.artist.toLowerCase().includes(query) ||
        s.album.toLowerCase().includes(query)
    );
    renderSongs(filtered);
    if (filtered.length === 0) {
        songItemContainer.innerHTML = `<p style="padding:24px;color:var(--text-secondary);text-align:center;">No results found for "<strong>${searchInput.value}</strong>"</p>`;
    }
});

// ===== SIDEBAR NAVIGATION =====
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        if (item.id === 'nav-search') {
            searchInput.focus();
        }
    });
});

document.querySelectorAll('.playlist-item').forEach(item => {
    item.addEventListener('click', () => {
        document.querySelectorAll('.playlist-item').forEach(p => p.classList.remove('active-playlist'));
        item.classList.add('active-playlist');
    });
});

// ===== QUEUE BUTTON =====
document.getElementById('queueBtn').addEventListener('click', () => {
    showToast('Queue: ' + songs.slice(songIndex).map(s => s.songName).join(' → ').substring(0, 60) + '…');
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT') return;
    switch (e.code) {
        case 'Space':
            e.preventDefault();
            masterPlay.click();
            break;
        case 'ArrowRight':
            document.getElementById('next').click();
            break;
        case 'ArrowLeft':
            document.getElementById('previous').click();
            break;
        case 'ArrowUp':
            e.preventDefault();
            volumeBar.value = Math.min(100, parseInt(volumeBar.value) + 5);
            volumeBar.dispatchEvent(new Event('input'));
            break;
        case 'ArrowDown':
            e.preventDefault();
            volumeBar.value = Math.max(0, parseInt(volumeBar.value) - 5);
            volumeBar.dispatchEvent(new Event('input'));
            break;
        case 'KeyM':
            muteBtn.click();
            break;
        case 'KeyS':
            shuffleBtn.click();
            break;
        case 'KeyR':
            repeatBtn.click();
            break;
        case 'KeyL':
            likeBtn.click();
            break;
    }
});

// ===== TOAST NOTIFICATION =====
let toastTimer;
function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== FORMAT TIME =====
function formatTime(secs) {
    if (isNaN(secs)) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
}

// ===== INIT =====
renderSongs();
renderRecommended();
updatePlayerUI();
updateHeroBanner();

// Show keyboard shortcut hint on load
setTimeout(() => showToast('💡 Press Space to play/pause, ← → to navigate'), 1500);