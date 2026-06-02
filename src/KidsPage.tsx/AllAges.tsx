import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Deal {
  dealID: string;
  title: string;
  thumb: string;
  salePrice: string;
  normalPrice: string;
  steamRatingText: string;
}

const AllAges = () => {
  const [games, setGames] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    fetch("https://www.cheapshark.com/api/1.0/deals")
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

  if (loading) return <h1>Loading...</h1>;

  return (
  <div className="px-8 py-6 space-y-12">
    
    <div>
      <h1 className="text-3xl font-bold mb-6">New & Updated</h1>

      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {games.slice(0, 10).map((game) => (
         <div
  key={game.dealID}
 onClick={() => {
  console.log(game);
  navigate(`/game/${game.dealID}`, {
    state: game,
  });
}}
  className="min-w-[180px] flex-shrink-0 cursor-pointer"
>
            <img
              src={game.thumb}
              alt={game.title}
              className="w-[180px] h-[180px] rounded-3xl object-cover"
            />

            <div className="pt-3">
              <h2 className="text-lg font-medium line-clamp-2">
                {game.title}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                ★ {game.steamRatingText || "4.0"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div className="bg-green-300 rounded-3xl p-8">
      <h1 className="text-3xl font-bold">
        Celebrate connections
      </h1>

      <p className="text-gray-700 mt-1 mb-6">
        Apps for empathy and belonging
      </p>

      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {games.slice(10, 20).map((game) => (
           <div
  key={game.dealID}
 onClick={() => {
  console.log(game);
  navigate(`/game/${game.dealID}`, {
    state: game,
  });
}}
  className="min-w-[180px] flex-shrink-0 cursor-pointer"
>
            <img
              src={game.thumb}
              alt={game.title}
              className="w-[180px] h-[180px] rounded-3xl object-cover"
            />

            <div className="pt-3">
              <h2 className="text-lg font-medium line-clamp-2">
                {game.title}
              </h2>

              <p className="text-gray-700 text-sm mt-1">
                ★ {game.steamRatingText || "4.0"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

    <div>
      <h1 className="text-3xl font-bold mb-6">
        Enriching Games
      </h1>

      <div className="flex gap-6 overflow-x-auto scrollbar-hide">
        {games.slice(20, 30).map((game) => (
           <div
  key={game.dealID}
  onClick={() => {
  console.log(game);
  navigate(`/game/${game.dealID}`, {
    state: game,
  });
}}
  className="min-w-[180px] flex-shrink-0 cursor-pointer"
>
            <img
              src={game.thumb}
              alt={game.title}
              className="w-[180px] h-[180px] rounded-3xl object-cover"
            />

            <div className="pt-3">
              <h2 className="text-lg font-medium line-clamp-2">
                {game.title}
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                ★ {game.steamRatingText || "4.0"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

  </div>
);
};

export default AllAges;