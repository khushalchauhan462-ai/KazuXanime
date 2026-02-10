// DOM Elements
const animeList = document.getElementById('animes_list');
const searchInput = document.getElementById('search');
const loader = document.getElementById('loader');
const popupBg = document.getElementById('popup_background');
const popupContent = document.getElementById('popup-content');

// API URL (Kitsu.io)
const API_URL = "https://kitsu.io/api/edge/anime?page[limit]=20&sort=-averageRating";

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchAnimes(API_URL);
});

// Fetch Animes
async function fetchAnimes(url) {
    try {
        loader.style.display = 'block';
        animeList.innerHTML = ''; // Clear list
        
        const response = await fetch(url);
        const data = await response.json();
        
        displayAnimes(data.data);
        loader.style.display = 'none';
        
        // Add subtle animation to loaded items
        anime({
            targets: '.anime-card',
            translateY: [50, 0],
            opacity: [0, 1],
            delay: anime.stagger(100) // Staggered animation effect
        });

    } catch (error) {
        console.error("Error loading anime:", error);
        loader.innerHTML = "<p>Error loading content. Please check internet.</p>";
    }
}

// Display Animes on Grid
function displayAnimes(animes) {
    animes.forEach(item => {
        const title = item.attributes.titles.en || item.attributes.titles.en_jp;
        const image = item.attributes.posterImage.medium;
        const desc = item.attributes.synopsis;
        const rating = item.attributes.averageRating;

        const card = document.createElement('div');
        card.classList.add('anime-card');
        
        card.innerHTML = `
            <img src="${image}" alt="${title}" class="card-img">
            <div class="card-info">
                <h3 class="card-title">${title}</h3>
            </div>
        `;

        // Click Event for Popup
        card.addEventListener('click', () => {
            openPopup(title, image, desc, rating);
        });

        animeList.appendChild(card);
    });
}

// Search Functionality
let timeout = null;
searchInput.addEventListener('input', (e) => {
    clearTimeout(timeout);
    const query = e.target.value;
    
    timeout = setTimeout(() => {
        if(query.length > 2) {
            const searchURL = `https://kitsu.io/api/edge/anime?filter[text]=${query}`;
            fetchAnimes(searchURL);
        } else if (query.length === 0) {
            fetchAnimes(API_URL); // Reset to popular
        }
    }, 500); // Debounce search
});

// Popup Functions
function openPopup(title, img, desc, rating) {
    // Generate Popup Content
    popupContent.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; gap:20px;">
            <img src="${img}" style="border-radius:10px; max-width:200px;">
            <div style="flex:1;">
                <h2 style="color:var(--primary); font-family:var(--font-head);">${title}</h2>
                <p style="color:#aaa; margin:10px 0;">Rating: <strong>${rating}%</strong></p>
                <p style="line-height:1.6; font-size:0.9rem;">${desc}</p>
                <br>
                <button style="background:var(--primary); border:none; color:white; padding:10px 20px; border-radius:5px; cursor:pointer; font-weight:bold;">
                    ▶ Watch Now
                </button>
            </div>
        </div>
    `;
    popupBg.classList.remove('hidden');
}

function closePopup() {
    popupBg.classList.add('hidden');
}

// Close on clicking background
popupBg.addEventListener('click', (e) => {
    if(e.target === popupBg) closePopup();
});