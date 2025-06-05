import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");
  const [movieId, setMovieId] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/movies", {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        setMovies(data);
      } catch (error) {
        console.error("Failed to fetch movies", error);
      }
    };
    fetchMovies();
  }, []);

  const handleAddMovie = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/movies",
        { title, genre },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setTitle("");
      setGenre("");
      window.location.reload();
    } catch (error) {
      console.error("Failed to add movie", error);
    }
  };

  const handleRateMovie = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "http://localhost:5000/api/ratings",
        { movieId, rating },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      setMovieId("");
      setRating("");
    } catch (error) {
      console.error("Failed to rate movie", error);
    }
  };

  return (
    <div>
      <h2>Movies</h2>
      <form onSubmit={handleAddMovie}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie Title"
        />
        <input
          type="text"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          placeholder="Genre"
        />
        <button type="submit">Add Movie</button>
      </form>
      <form onSubmit={handleRateMovie}>
        <select value={movieId} onChange={(e) => setMovieId(e.target.value)}>
          <option value="">Select Movie</option>
          {movies.map((movie) => (
            <option key={movie._id} value={movie._id}>
              {movie.title}
            </option>
          ))}
        </select>
        <input
          type="number"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          placeholder="Rating (1-5)"
          min="1"
          max="5"
        />
        <button type="submit">Rate Movie</button>
      </form>
      <button onClick={() => navigate("/recommendations")}>
        Get Recommendations
      </button>
      <ul>
        {movies.map((movie) => (
          <li key={movie._id}>
            {movie.title} ({movie.genre})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Movies;
