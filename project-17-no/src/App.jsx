import { useEffect, useState } from 'react'

const API_URL =
  'https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=3fd2be6f0c70a2a598f084ddfb75487c&page=1'
const SEARCH_API =
  'https://api.themoviedb.org/3/search/movie?api_key=3fd2be6f0c70a2a598f084ddfb75487c&query='
const IMG_PATH = 'https://image.tmdb.org/t/p/w1280'

function App() {
  const [movies, setMovies] = useState([])
  const [searchTerm, setSearchTerm] = useState('')

  // Загружаем популярные фильмы при первом запуске
  useEffect(() => {
    fetchMovies(API_URL)
  }, [])

  // Функция запроса к API
  const fetchMovies = async (url) => {
    try {
      const res = await fetch(url)
      const data = await res.json()
      setMovies(data.results)
    } catch (err) {
      console.error('Ошибка при загрузке фильмов:', err)
    }
  }

  // Отправка формы поиска
  const handleSubmit = (e) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      fetchMovies(SEARCH_API + searchTerm)
      setSearchTerm('')
    }
  }

  // Цвет рейтинга
  const getClassByRate = (vote) => {
    if (vote >= 8) return 'green'
    if (vote >= 5) return 'orange'
    return 'red'
  }

  return (
    <>
      <header>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            className="search"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </form>
      </header>

      <main className="movie-container">
        {movies.map((movie) => (
          <div className="movie" key={movie.id}>
            <img
              src={
                movie.poster_path
                  ? IMG_PATH + movie.poster_path
                  : 'https://via.placeholder.com/300x450?text=No+Image'
              }
              alt={movie.title}
            />
            <div className="movie-info">
              <h3>{movie.title}</h3>
              <span className={getClassByRate(movie.vote_average)}>
                {movie.vote_average}
              </span>
            </div>
            <div className="overview">
              <h3>Overview</h3>
              <p>{movie.overview || 'No description available.'}</p>
            </div>
          </div>
        ))}
      </main>
    </>
  )
}

export default App
