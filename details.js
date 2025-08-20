const params = new URLSearchParams(window.location.search);
 const movieId = params.get('id');
const movieTitle = document.querySelector('.movie-title');
const movieOverview = document.querySelector('.movie-overview');
const movieReleaseDate = document.querySelector('.movie-release-date');

 const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwY2JmMWRmM2I2MDkzZWE4ZDA5YTZmNWQxYWE3ZWEzMCIsIm5iZiI6MTc1NTU5OTgyOS42OTUwMDAyLCJzdWIiOiI2OGE0NTNkNTcxMjFlNTgwNTFjYTc3ODAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.luqLCo3GuQlx5yAl0CG3F8l-2-dk20ZTkraa-AvW8sw'
  }
};   
 

async function fetchMovieDetails() {
    try {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=en-US`, options);
        const movieData = await response.json();
         const imageBaseUrl = 'https://image.tmdb.org/t/p/w500';
       
         movieTitle.textContent = movieData.title;
        movieOverview.textContent = movieData.overview;
        movieReleaseDate.textContent = `Release Date: ${movieData.release_date}`;
        
        const posterUrl = imageBaseUrl + movieData.poster_path;
        const posterImage = document.querySelector('.movie-poster');
        posterImage.style.backgroundImage = `url(${posterUrl})`;
        posterImage.style.backgroundSize = 'cover';
    
    } catch (error) {
        console.error('Error fetching movie details:', error);
    }
}
fetchMovieDetails();
