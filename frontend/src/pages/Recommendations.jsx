import { useState, useEffect } from "react";
import axios from "axios";

function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/api/recommendations",
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        setRecommendations(data);
      } catch (error) {
        console.error("Failed to fetch recommendations", error);
      }
    };
    fetchRecommendations();
  }, []);

  return (
    <div>
      <h2>Recommended Movies</h2>
      <ul>
        {recommendations.map((movie) => (
          <li key={movie._id}>
            {movie.title} ({movie.genre})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Recommendations;
