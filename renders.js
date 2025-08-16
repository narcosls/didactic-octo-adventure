const movieGrid = document.getElementById('movie-grid');

fetch('movie-list.json')
  .then(res => res.json())
  .then(movies => {
    movies.forEach(movie => {
      const card = document.createElement('div');
      card.className = 'movie-card';
      card.onclick = () => {
        window.location.href = `movie.html?file=${movie.file}`;
      };

      const thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.style.backgroundImage = `url('${movie.thumbnail}')`;

      const banner = document.createElement('div');
      banner.className = 'title-banner';
      banner.innerText = movie.name;

      card.appendChild(thumb);
      card.appendChild(banner);
      movieGrid.appendChild(card);
    });
  });
