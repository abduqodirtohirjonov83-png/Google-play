import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Game {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
}

const Ages = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://www.freetogame.com/api/games")
      .then((res) => res.json())
      .then((data) => {
        setGames(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-2xl font-bold">Loading...</h1>
      </div>
    );
  }

  return (
    <div className="px-6 py-8">
      <h1 className="text-4xl font-bold mb-8">
        Popular Games
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {games.slice(0, 20).map((game) => (
          <div
            key={game.id}
            onClick={() =>
              navigate(`/ages/${game.id}`, {
                state: game,
              })
            }
            className="group cursor-pointer"
          >
            <div className="bg-white rounded-[28px] overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <div className="relative">
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  className="w-full h-[220px] object-cover"
                />

                <div className="absolute top-3 left-3 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  GAME
                </div>
              </div>

              <div className="p-4">
                <h2 className="font-semibold text-lg line-clamp-2">
                  {game.title}
                </h2>

                <p className="text-gray-500 text-sm mt-1">
                  {game.genre}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <span className="text-blue-600 font-medium text-sm">
                    {game.platform}
                  </span>

                  <span className="text-yellow-500">
                    ⭐ 4.7
                  </span>
                </div>

                <button className="w-full mt-4 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-full font-medium transition">
                  Play Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ages;