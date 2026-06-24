// ── TMDB poster loading ────────────────────────────────────────────────────
const TMDB_KEY = document.documentElement.dataset.tmdbKey || '';

async function fetchPoster(tmdbId, mediaType) {
  if (!tmdbId || !TMDB_KEY || TMDB_KEY === 'YOUR_TMDB_API_KEY') return null;
  const type = mediaType === 'show' ? 'tv' : 'movie';
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/${type}/${tmdbId}?api_key=${TMDB_KEY}`
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.poster_path
      ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
      : null;
  } catch {
    return null;
  }
}

async function loadPosters() {
  const imgs = document.querySelectorAll('img[data-tmdb-id]');
  await Promise.all(Array.from(imgs).map(async (img) => {
    const id = img.dataset.tmdbId;
    const type = img.dataset.tmdbType;
    if (!id) return;
    const url = await fetchPoster(id, type);
    if (url) img.src = url;
  }));
}

// ── Filtering & sorting ────────────────────────────────────────────────────
function initFilters() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll('.review-card'));
  const emptyState = document.getElementById('empty-state');

  // Populate genre + year selects from existing cards
  const genreSelect = document.getElementById('genre-select');
  const yearSelect  = document.getElementById('year-select');
  const sortSelect  = document.getElementById('sort-select');

  const genres = [...new Set(cards.map(c => c.dataset.genre).filter(Boolean))].sort();
  const years  = [...new Set(cards.map(c => c.dataset.year).filter(Boolean))].sort((a, b) => b - a);

  genres.forEach(g => {
    const opt = document.createElement('option');
    opt.value = g; opt.textContent = g.charAt(0).toUpperCase() + g.slice(1);
    genreSelect.appendChild(opt);
  });

  years.forEach(y => {
    const opt = document.createElement('option');
    opt.value = y; opt.textContent = y;
    yearSelect.appendChild(opt);
  });

  let activeType  = 'all';
  let activeGenre = 'all';
  let activeYear  = 'all';
  let activeSort  = 'date';

  function applyFilters() {
    let visible = cards.filter(card => {
      const typeMatch  = activeType  === 'all' || card.dataset.type  === activeType;
      const genreMatch = activeGenre === 'all' || card.dataset.genre === activeGenre;
      const yearMatch  = activeYear  === 'all' || card.dataset.year  === activeYear;
      return typeMatch && genreMatch && yearMatch;
    });

    // Sort
    visible.sort((a, b) => {
      if (activeSort === 'score') {
        return parseFloat(b.dataset.score || 0) - parseFloat(a.dataset.score || 0);
      }
      if (activeSort === 'year') {
        return parseInt(b.dataset.year || 0) - parseInt(a.dataset.year || 0);
      }
      // date (default) — DOM order already newest-first from Jekyll
      return 0;
    });

    const visibleSet = new Set(visible);
    cards.forEach(card => {
      card.classList.toggle('hidden', !visibleSet.has(card));
    });

    // Re-order visible cards in DOM by appending in sorted order
    visible.forEach(card => grid.appendChild(card));

    emptyState.style.display = visible.length === 0 ? 'block' : 'none';
  }

  // Type buttons
  document.querySelectorAll('.filter-btn[data-filter="type"]').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn[data-filter="type"]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeType = btn.dataset.value;
      applyFilters();
    });
  });

  genreSelect.addEventListener('change', () => { activeGenre = genreSelect.value; applyFilters(); });
  yearSelect.addEventListener('change',  () => { activeYear  = yearSelect.value;  applyFilters(); });
  sortSelect.addEventListener('change',  () => { activeSort  = sortSelect.value;  applyFilters(); });
}

// ── Init ───────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  loadPosters();
  initFilters();
});
