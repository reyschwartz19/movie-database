const searchBar =  document.querySelector('#search');
const searchButton = document.querySelector('#searchButton');
const container = document.querySelector('.movie-list');
 const loading = document.querySelector('.loading');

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
        card.style.cursor = 'pointer';
        loading.style.display = 'none';
       container.appendChild(card);
       card.addEventListener('click', () =>{
            const movieId = movie.id;
            window.location.href = `details.html?id=${movieId}`;
       })
       });
    } 
    catch(error){
        console.error('Error fetching popular movies:', error);
    }
 }
displayPopular();

 async function searchMovies() {
    query = searchBar.value.trim(); 
    const encodedQuery = encodeURIComponent(query);
    const resultHeading = document.querySelector('.results')
     const popularHeading = document.querySelector('.popular')
    
 
 const searchApiUrl = `https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&language=en-US&page=1&include_adult=true`;
    
    try {
      const response = await fetch(searchApiUrl, options);
      const data = await response.json();
      container.innerHTML = '';
      const resultsCount = data.results.length;
        if (resultsCount === 0) {
            const noResultsMessage = document.createElement('div');
            noResultsMessage.textContent = 'No results found';
            container.appendChild(noResultsMessage);
            return;
        }
        popularHeading.style.display = 'none';
        resultHeading.textContent = `Results (${resultsCount})`;
        
        resultHeading.style.display = 'block';
        console.log(data);

      data.results.forEach(movie => {
        const imgUrl = imageBaseUrl + movie.poster_path;
        const card = document.createElement('div');
        card.classList.add('movie-card');
        card.style.backgroundImage = `url(${imgUrl})`;
        card.style.backgroundSize = 'cover';
        card.style.cursor = 'pointer';
       
        container.appendChild(card);
        card.addEventListener('click', () =>{
            const movieId = movie.id;
            window.location.href = `details.html?id=${movieId}`;
       })
      });
       loading.style.display = 'none';
    } catch (error) {
      console.error('Error searching movies:', error);
    }
  
 }

searchButton.addEventListener('click', searchMovies);