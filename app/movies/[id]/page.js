"use client";
import { useParams } from "next/navigation";
import Layout from "../../../components/Layout";
import { useState } from "react";

export default function MovieDetail() {
  const params = useParams();
  const { id } = params;
  const [selectedQuality, setSelectedQuality] = useState("1080p");

  // Mock movie data
  const movie = {
    id: 1,
    title: "Inception",
    year: 2010,
    rating: 8.8,
    duration: "2h 28m",
    genre: ["Action", "Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Ellen Page"],
    description:
      "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    image: "https://via.placeholder.com/400x600",
    downloadLinks: {
      "480p": "#",
      "720p": "#",
      "1080p": "#",
      "4K": "#",
    },
  };

  return (
    <Layout title={`${movie.title} - FilmVault`}>
      <div className="max-w-7xl mx-auto">
        {/* Movie content from previous example */}
      </div>
    </Layout>
  );
}
