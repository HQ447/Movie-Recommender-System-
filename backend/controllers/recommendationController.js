import Rating from "../models/Rating.js";
import Movie from "../models/Movie.js";

function cosineSimilarity(vecA, vecB) {
  const dotProduct = vecA.reduce((sum, a, i) => sum + a * vecB[i], 0);
  const normA = Math.sqrt(vecA.reduce((sum, a) => sum + a * a, 0));
  const normB = Math.sqrt(vecB.reduce((sum, b) => sum + b * b, 0));
  return normA && normB ? dotProduct / (normA * normB) : 0;
}

export const getRecommendations = async (req, res) => {
  const userId = req.user.userId;
  try {
    // Fetch all ratings
    const ratings = await Rating.find().populate("userId movieId");
    const users = [...new Set(ratings.map((r) => r.userId._id.toString()))];
    const movies = [...new Set(ratings.map((r) => r.movieId._id.toString()))];

    // Create user-movie rating matrix
    const ratingMatrix = {};
    users.forEach((user) => {
      ratingMatrix[user] = {};
      movies.forEach((movie) => {
        ratingMatrix[user][movie] = 0;
      });
    });
    ratings.forEach((r) => {
      ratingMatrix[r.userId._id][r.movieId._id] = r.rating;
    });

    // Compute similarity with other users
    const targetUserRatings = Object.values(ratingMatrix[userId]);
    const similarities = [];
    for (let otherUser of users) {
      if (otherUser !== userId) {
        const otherUserRatings = Object.values(ratingMatrix[otherUser]);
        const similarity = cosineSimilarity(
          targetUserRatings,
          otherUserRatings
        );
        similarities.push({ user: otherUser, similarity });
      }
    }

    // Get top 3 similar users
    const topSimilarUsers = similarities
      .sort((a, b) => b.similarity - a.similarity)
      .slice(0, 3);

    // Recommend movies not yet rated by the user
    const recommendations = new Set();
    for (let similarUser of topSimilarUsers) {
      for (let movie in ratingMatrix[similarUser.user]) {
        if (
          ratingMatrix[similarUser.user][movie] > 3 &&
          ratingMatrix[userId][movie] === 0
        ) {
          recommendations.add(movie);
        }
      }
    }

    // Fetch movie details
    const recommendedMovies = await Movie.find({
      _id: { $in: Array.from(recommendations) },
    });
    res.json(recommendedMovies);
  } catch (error) {
    res.status(500).json({ error: "Failed to generate recommendations" });
  }
};
