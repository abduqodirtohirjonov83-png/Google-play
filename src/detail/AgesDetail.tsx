import { useLocation, useNavigate } from "react-router-dom";

export default function AgesDetail() {
  const { state: game } = useLocation();
  const navigate = useNavigate();

  if (!game) {
    return (
      <div className="h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          Game Not Found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="relative h-[450px]">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 bg-white px-5 py-2 rounded-full shadow-lg"
        >
          ← Back
        </button>

        <div className="absolute bottom-10 left-10 flex items-end gap-8">
          <img
            src={game.thumbnail}
            alt={game.title}
            className="w-52 h-52 rounded-3xl border-4 border-white shadow-2xl"
          />

          <div className="text-white">
            <h1 className="text-5xl font-bold">
              {game.title}
            </h1>

            <p className="text-xl mt-3">
              🎮 {game.genre}
            </p>

            <p className="text-xl mt-2">
              💻 {game.platform}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-10">
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-3xl font-bold mb-5">
            About Game
          </h2>

          <p className="text-lg text-gray-600 leading-8">
            {game.title} is a {game.genre} game available on{" "}
            {game.platform}. Enjoy exciting gameplay,
            adventures and multiplayer experience.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold">
              Play Now
            </button>

            <button className="bg-gray-200 hover:bg-gray-300 px-8 py-4 rounded-full font-semibold">
              Add Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}