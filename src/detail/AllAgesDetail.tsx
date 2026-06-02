import { useLocation, useNavigate } from "react-router-dom";

export default function AllAgesDetail() {
  const { state: game } = useLocation();
  const navigate = useNavigate();


const location = useLocation();

console.log("LOCATION:", location);
console.log("STATE:", location.state);

const game2 = location.state;
  if (!game) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl font-bold">Game not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="relative h-[400px]">
        <img
          src={game.thumb}
          alt={game.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <button
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 bg-white px-5 py-2 rounded-full shadow-lg"
        >
          ← Back
        </button>

        <div className="absolute bottom-10 left-10 flex items-end gap-6">
          <img
            src={game.thumb}
            alt={game.title}
            className="w-44 h-44 rounded-3xl shadow-2xl border-4 border-white"
          />

          <div className="text-white">
            <h1 className="text-5xl font-bold">
              {game.title}
            </h1>

            <p className="mt-2 text-xl">
              ⭐ {game.steamRatingText || "4.5"}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="bg-white rounded-3xl shadow-xl p-8">

          <div className="flex gap-6 mb-8">
            <div className="bg-green-100 px-6 py-4 rounded-2xl">
              <p className="text-sm text-gray-500">
                Sale Price
              </p>

              <h2 className="text-3xl font-bold text-green-600">
                ${game.salePrice}
              </h2>
            </div>

            <div className="bg-gray-100 px-6 py-4 rounded-2xl">
              <p className="text-sm text-gray-500">
                Normal Price
              </p>

              <h2 className="text-3xl font-bold">
                ${game.normalPrice}
              </h2>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-4">
            About this game
          </h3>

          <p className="text-gray-600 leading-8 text-lg">
            {game.title} is one of the most popular games
            available on CheapShark. Enjoy amazing gameplay,
            great graphics and exciting adventures.
          </p>

          <button className="mt-8 bg-green-600 hover:bg-green-700 text-white px-10 py-4 rounded-full text-lg font-semibold shadow-lg">
            Install
          </button>
        </div>
      </div>
    </div>
  );
}