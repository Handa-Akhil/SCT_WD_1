document.querySelectorAll('.movie-card').forEach(card => {
    card.addEventListener('click', () => {
        const title = card.getAttribute('data-title');
        const year = card.getAttribute('data-year');
        const age = card.getAttribute('data-age');
        const duration = card.getAttribute('data-duration');
        const genre = card.getAttribute('data-genre');
        const description = card.getAttribute('data-description');

        
        document.querySelector('#movie-details h1').textContent = title;
        document.querySelector('#movie-year').textContent = year;
        document.querySelector('#movie-age').textContent = age;
        document.querySelector('#movie-duration').textContent = duration;
        document.querySelector('#movie-genre').textContent = genre;
        document.querySelector('#movie-description').textContent = description;

        const imagePath = card.querySelector('img').src;
        document.body.style.backgroundImage = `url(${imagePath})`;
    });
});

const genreFilter = document.getElementById('genre-filter');
const movieCards = document.querySelectorAll('.movie-card');

genreFilter.addEventListener('change', () => {
    const selectedGenre = genreFilter.value.toLowerCase();

    movieCards.forEach(card => {
        const cardGenre = card.getAttribute('data-genre').toLowerCase();

        if (selectedGenre === 'all' || cardGenre.includes(selectedGenre)) {
            
            card.style.display = 'block';
            setTimeout(() => {
                card.style.opacity = 1;
                card.style.transform = 'scale(1)';
            }, 10);
        } else {
           
            card.style.opacity = 0;
            card.style.transform = 'scale(0.9)';
            setTimeout(() => {
                card.style.display = 'none';
            }, 500); 
        }
    });
});


movieCards.forEach(card => {
    card.style.transition = 'opacity 0.5s ease-in-out, transform 0.5s ease-in-out';
    card.style.opacity = 1;
    card.style.transform = 'scale(1)';
});


const carouselTrack = document.querySelector('.carousel-track');
carouselTrack.addEventListener('mouseenter', () => {
    carouselTrack.style.animationPlayState = 'paused';
});
carouselTrack.addEventListener('mouseleave', () => {
    carouselTrack.style.animationPlayState = 'running';
});
document.querySelector('.filter-container').removeAttribute('hidden');