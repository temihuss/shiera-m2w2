const movies = [
    {
        title: "Inception",
        year: 2010,
        rating: 8.8,
        genre: "sci-fi"
    },
    {
        title: "Interstellar",
        year: 2014,
        rating: 8.7,
        genre: "sci-fi"
    },
    {
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0,
        genre: "action"
    },
    {
        title: "Parasite",
        year: 2019,
        rating: 8.5,
        genre: "thriller"
    },
    {
        title: "The Godfather",
        year: 1972,
        rating: 9.2,
        genre: "crime"
    },
    {
        title: "Avengers: Endgame",
        year: 2019,
        rating: 8.4,
        genre: "action"
    },
    {
        title: "Toy Story",
        year: 1995,
        rating: 8.3,
        genre: "animation"
    },
    {
        title: "Coco",
        year: 2017,
        rating: 8.4,
        genre: "animation"
    },
    {
        title: "Titanic",
        year: 1997,
        rating: 7.9,
        genre: "romance"
    },
    {
        title: "The Notebook",
        year: 2004,
        rating: 7.8,
        genre: "romance"
    },
    {
        title: "Joker",
        year: 2019,
        rating: 8.4,
        genre: "crime"
    },
    {
        title: "Gladiator",
        year: 2000,
        rating: 8.5,
        genre: "action"
    },
    {
        title: "The Matrix",
        year: 1999,
        rating: 8.7,
        genre: "sci-fi"
    },
    {
        title: "Shrek",
        year: 2001,
        rating: 7.9,
        genre: "comedy"
    },
    {
        title: "Finding Nemo",
        year: 2003,
        rating: 8.2,
        genre: "animation"
    },
    {
        title: "The Hangover",
        year: 2009,
        rating: 7.7,
        genre: "comedy"
    },
    {
        title: "Dune",
        year: 2021,
        rating: 8.0,
        genre: "adventure"
    },
    {
        title: "The Lord of the Rings",
        year: 2003,
        rating: 9.0,
        genre: "fantasy"
    },
    {
        title: "Spider-Man: No Way Home",
        year: 2021,
        rating: 8.2,
        genre: "action"
    },
    {
        title: "Inside Out",
        year: 2015,
        rating: 8.1,
        genre: "animation"
    }
];

let selectedGenre = "all";
let searchQuery = "";
let sortOption = "default"
const genreFilter = document.querySelector("#genre-filter")
const searchInput = document.querySelector("#search-input");
const topRatedBtn = document.querySelector("#top-rated-btn")


searchInput.addEventListener("input", () => {

    searchQuery = searchInput.value;
    updateUI();
}
)
genreFilter.addEventListener("change", () =>{
    selectedGenre = genreFilter.value;
    updateUI();
})

topRatedBtn.addEventListener("click", () => {
    if (sortOption === "default") {
        sortOption = "rating";
    } else {
        sortOption = "default";
    }

    updateUI();
})


function renderMovies(moviesToRender) {

    const movieGrid = document.querySelector("#movie-grid")

    movieGrid.innerHTML = moviesToRender.map((movie) => {
        return `
        <div class="movie-card">

        <h2>${movie.title}</h2>
        <p><strong>Year:</strong>${movie.year}</p>
        <p><strong>Genre:</strong>${movie.genre}</p>
        <p><strong>Rating:</strong>${movie.rating}</p>
        </div>
        `;
    }).join("")
}

function updateUI() {

    let filteredMovies = [... movies]

    if(selectedGenre !== "all") {

        filteredMovies = filteredMovies.filter((movie) => {
            return movie.genre === selectedGenre;
        })
    }

    if(searchQuery !== ""){

        filteredMovies = filteredMovies.filter((movie) => {
            return movie.title
                   .toLowerCase()
                   .includes(searchQuery.toLowerCase().trim())
        })
    }

    if (sortOption === "rating"){

        filteredMovies.sort((a, b) => {
            return b.rating - a.rating;
        })
    }

    renderMovies(filteredMovies)
}

renderMovies(movies);