const movies = [
    { id: 1, title: "Dune: Hành Tinh Cát", year: 2024, genres: ["Khoa học", "Phiêu lưu"], poster: "img/dune.jpg", director: "Denis Villeneuve", desc: "Sử thi về Paul Atreides tại hành tinh Arrakis." },
    { id: 2, title: "Lật Mặt 7", year: 2024, genres: ["Gia đình", "Kịch tính"], poster: "img/latmat7.webp", director: "Lý Hải", desc: "Bức tranh cảm động về tình thân và những hy sinh vô bờ bến." },
    { id: 3, title: "Oppenheimer", year: 2023, genres: ["Lịch sử", "Tiểu sử"], poster: "img/oppenheimer.jpeg", director: "Christopher Nolan", desc: "Cha đẻ bom nguyên tử trong dự án Manhattan." },
    { id: 4, title: "Spider-Man: No Way Home", year: 2021, genres: ["Hành động", "Viễn tưởng"], poster: "img/spiderman.webp", director: "Jon Watts", desc: "Hành trình đa vũ trụ kinh điển của Marvel." },
    { id: 5, title: "Your Name", year: 2016, genres: ["Hoạt hình", "Lãng mạn"], poster: "img/yourname.png", director: "Makoto Shinkai", desc: "Sợi dây duyên phận vượt qua không gian và thời gian." },
    { id: 6, title: "The Dark Knight", year: 2008, genres: ["Hành động", "Tội phạm"], poster: "img/batman.jpg", director: "C. Nolan", desc: "Batman đối đầu với ác nhân Joker." },
    { id: 7, title: "Inception", year: 2010, genres: ["Khoa học", "Hành động"], poster: "img/inception.jpg", director: "C. Nolan", desc: "Kẻ trộm xâm nhập vào thế giới tiềm thức." },
    { id: 8, title: "Interstellar", year: 2014, genres: ["Khoa học", "Phiêu lưu"], poster: "img/interstellar.jpg", director: "C. Nolan", desc: "Chuyến du hành tìm kiếm hy vọng cho nhân loại." },
    { id: 9, title: "Parasite", year: 2019, genres: ["Kịch tính", "Tội phạm"], poster: "img/parasite.jpg", director: "Bong Joon-ho", desc: "Mặt tối của sự phân hóa giàu nghèo." },
    { id: 10, title: "Soul", year: 2020, genres: ["Hoạt hình", "Âm nhạc"], poster: "img/soul.jpg", director: "Pete Docter", desc: "Khám phá câu hỏi lớn nhất của cuộc đời." },
    { id: 11, title: "Avengers: Endgame", year: 2019, genres: ["Hành động", "Viễn tưởng"], poster: "img/endgame.jpg", director: "Russo Brothers", desc: "Lời hồi kết cho một kỷ nguyên siêu anh hùng." },
    { id: 12, title: "John Wick 4", year: 2023, genres: ["Hành động", "Tội phạm"], poster: "img/johnwick.jpg", director: "Chad Stahelski", desc: "Sát thủ huyền thoại John Wick tái xuất." },
    { id: 13, title: "The Godfather", year: 1972, genres: ["Tội phạm", "Kịch tính"], poster: "img/godfather.jpg", director: "F. Coppola", desc: "Đế chế Mafia và gia tộc Corleone." },
    { id: 14, title: "Titanic", year: 1997, genres: ["Lãng mạn", "Kịch tính"], poster: "img/titanic.webp", director: "James Cameron", desc: "Câu chuyện tình bất tử trên con tàu thảm họa." },
    { id: 15, title: "The Matrix", year: 1999, genres: ["Hành động", "Khoa học"], poster: "img/matrix.jpg", director: "Wachowskis", desc: "Thực tại hay ảo giác trong thế giới máy móc." },
    { id: 16, title: "Lion King", year: 1994, genres: ["Hoạt hình", "Phiêu lưu"], poster: "img/lionking.jpg", director: "Roger Allers", desc: "Vị vua tương lai của vùng đất kiêu hãnh." },
    { id: 17, title: "Gladiator", year: 2000, genres: ["Hành động", "Lịch sử"], poster: "img/gladiator.webp", director: "Ridley Scott", desc: "Võ sĩ giác đấu vĩ đại của La Mã." },
    { id: 18, title: "Avatar: The Way of Water", year: 2022, genres: ["Hành động", "Khoa học"], poster: "img/avatar.jpg", director: "James Cameron", desc: "Sự trở lại tuyệt mỹ của Pandora." },
    { id: 19, title: "Forrest Gump", year: 1994, genres: ["Kịch tính", "Lãng mạn"], poster: "img/forest.jpg", director: "Robert Zemeckis", desc: "Chạy đi Forrest, chạy đi!" },
    { id: 20, title: "Joker", year: 2019, genres: ["Tội phạm", "Kịch tính"], poster: "img/joker.jpg", director: "Todd Phillips", desc: "Nguồn gốc của sự điên loạn tại Gotham." }
];

let favorites = JSON.parse(localStorage.getItem('my-favorites')) || [];
const movieGrid = document.getElementById('movie-grid');
const genreList = document.getElementById('genre-list');
const searchInput = document.getElementById('search-input');
const themeBtn = document.getElementById('theme-toggle');

function renderMovies(data) {
    const countBadge = document.getElementById('movie-count');
    if (countBadge) countBadge.innerText = `${data.length} phim`;
    movieGrid.innerHTML = data.map(m => `
        <div class="movie-card" onclick="openModal(${m.id})">
            <img src="${m.poster}" alt="${m.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/300x450?text=No+Image'">
            <div class="card-info">
                <h4>${m.title}</h4>
                <p>${m.year} • ${m.genres[0]}</p>
            </div>
        </div>
    `).join('');
}

function initGenres() {
    const genres = [...new Set(movies.flatMap(m => m.genres))];
    genreList.innerHTML = genres.map(g => `<label><input type="checkbox" class="genre-cb" value="${g}"> ${g}</label>`).join('');
    document.querySelectorAll('.genre-cb').forEach(cb => cb.addEventListener('change', filterMovies));
}

function filterMovies() {
    const term = searchInput.value.toLowerCase().trim();
    const checked = Array.from(document.querySelectorAll('.genre-cb:checked')).map(c => c.value);
    const filtered = movies.filter(m => {
        const matchTitle = m.title.toLowerCase().includes(term);
        const matchGenre = checked.length === 0 || checked.some(g => m.genres.includes(g));
        return matchTitle && matchGenre;
    });
    renderMovies(filtered);
}

function debounce(fn, ms) {
    let timer;
    return () => { clearTimeout(timer); timer = setTimeout(() => fn(), ms); };
}
searchInput.addEventListener('input', debounce(filterMovies, 400));

function openModal(id) {
    const m = movies.find(i => i.id === id);
    const isFav = favorites.includes(id);
    document.getElementById('modal-body').innerHTML = `
        <img src="${m.poster}" onerror="this.src='https://via.placeholder.com/300x450?text=No+Poster'">
        <div>
            <div style="display:flex; justify-content: space-between; align-items: start; gap:15px;">
                <h2 style="font-size:2rem; line-height:1.1;">${m.title} (${m.year})</h2>
                <button class="btn-fav ${isFav ? 'active' : ''}" onclick="toggleFavorite(${m.id}, this)">
                    <svg viewBox="0 0 24 24" style="width:18px; fill:currentColor; margin-right:5px;"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                    <span>${isFav ? 'Đã thích' : 'Yêu thích'}</span>
                </button>
            </div>
            <p style="color:var(--primary); font-weight:700; margin:10px 0;">${m.genres.join(' / ')}</p>
            <div class="modal-actions">
                <div class="star-rating"><span class="star" data-v="1">★</span><span class="star" data-v="2">★</span><span class="star" data-v="3">★</span><span class="star" data-v="4">★</span><span class="star" data-v="5">★</span></div>
                <span id="rate-label" style="font-size:0.85rem; opacity:0.8;">Đánh giá phim</span>
            </div>
            <p style="margin:15px 0;"><strong>Đạo diễn:</strong> ${m.director}</p>
            <p style="line-height:1.7; opacity:0.9;">${m.desc}</p>
            <button id="trailer-btn" onclick="handleFakeTrailer(this)" style="width:100%; padding:15px; background:var(--primary); color:white; border:none; border-radius:15px; cursor:pointer; font-weight:700; margin-top:25px; display:flex; align-items:center; justify-content:center;">▶ XEM TRAILER</button>
        </div>
    `;
    document.getElementById('movie-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    const stars = document.querySelectorAll('.star');
    stars.forEach((s, idx) => {
        s.onclick = () => {
            stars.forEach(st => st.classList.remove('active'));
            for(let i=0; i<=idx; i++) stars[i].classList.add('active');
            document.getElementById('rate-label').innerText = `Đã đánh giá ${idx+1}/5 sao`;
        }
    });
}

function handleFakeTrailer(btn) {
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<div class="spinner"></div> Đang kết nối server...`;
    setTimeout(() => {
        btn.style.background = "#e67e22";
        btn.innerHTML = `⚠️ Trailer hiện chưa khả dụng`;
        setTimeout(() => {
            btn.disabled = false;
            btn.style.background = "var(--primary)";
            btn.innerHTML = originalText;
        }, 2000);
    }, 1500);
}

function toggleFavorite(id, btn) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(fid => fid !== id);
        btn.classList.remove('active');
        btn.querySelector('span').innerText = "Yêu thích";
    } else {
        favorites.push(id);
        btn.classList.add('active');
        btn.querySelector('span').innerText = "Đã thích";
    }
    localStorage.setItem('my-favorites', JSON.stringify(favorites));
}

document.querySelector('.close-modal').onclick = () => {
    document.getElementById('movie-modal').style.display = 'none';
    document.body.style.overflow = 'auto';
};

window.onclick = (e) => {
    if(e.target == document.getElementById('movie-modal')) {
        document.getElementById('movie-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

themeBtn.onclick = () => {
    const isDark = document.documentElement.classList.toggle('dark-mode');
    themeBtn.innerText = isDark ? "☀️ Chế độ sáng" : "🌙 Chế độ tối";
    localStorage.setItem('theme-pref', isDark ? 'dark' : 'light');
};

window.onload = () => {
    const currentTheme = localStorage.getItem('theme-pref');
    themeBtn.innerText = currentTheme === 'dark' ? "☀️ Chế độ sáng" : "🌙 Chế độ tối";
    initGenres();
    renderMovies(movies);
}