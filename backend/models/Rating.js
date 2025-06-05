import mongoose from "mongoose";
const ratingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  movieId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Movie",
    required: true,
  },
  rating: { type: Number, required: true, min: 1, max: 5 },
});

export default mongoose.model("Rating", ratingSchema);
