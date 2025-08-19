const searchBar =  document.querySelector('#search');
const searchButton = document.querySelector('#searchButton');
const container = document.querySelector('.movie-list');

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwY2JmMWRmM2I2MDkzZWE4ZDA5YTZmNWQxYWE3ZWEzMCIsIm5iZiI6MTc1NTU5OTgyOS42OTUwMDAyLCJzdWIiOiI2OGE0NTNkNTcxMjFlNTgwNTFjYTc3ODAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.luqLCo3GuQlx5yAl0CG3F8l-2-dk20ZTkraa-AvW8sw'
  }
};

const apiUrl = 'https://api.themoviedb.org/3/movie/popular?language=en-US&page=1';

 fetch(apiUrl, options)
 .then(response => response.json())
 .then(data => {
    console.log(data);
 });

const imageBaseUrl = 'https://image.tmdb.org/t/p/w500';

 async function displayPopular(){
    try{
       const response = await fetch(apiUrl, options);
       const data = await response.json();

       container.innerHTML = '';
       data.results.forEach(movie => {
        const imgUrl = imageBaseUrl + movie.poster_path;
        const card = document.createElement('div');
        card.classList.add('movie-card');
        card.style.backgroundImage = `url(${imgUrl})`;
        card.style.backgroundSize = 'cover';
        
       container.appendChild(card);
       });
    } 
    catch(error){
        console.error('Error fetching popular movies:', error);
    }
 }
displayPopular();