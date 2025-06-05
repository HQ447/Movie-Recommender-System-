import Movie from "../models/Movie.js";
import Rating from "../models/Rating.js";

export const addMovie = async (req, res) => {
  const { title, genre } = req.body;
  try {
    const movie = new Movie({ title, genre });
    await movie.save();
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ error: "Failed to add movie" });
  }
};

export const rateMovie = async (req, res) => {
  const { movieId, rating } = req.body;
  const userId = req.user.userId;
  try {
    const newRating = new Rating({ userId, movieId, rating });
    await newRating.save();
    res.status(201).json(newRating);
  } catch (error) {
    res.status(500).json({ error: "Failed to rate movie" });
  }
};

export const getMovies = async (req, res) => {
  try {
    const movies = await Movie.find();
    res.json(movies);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch movies" });
  }
};
