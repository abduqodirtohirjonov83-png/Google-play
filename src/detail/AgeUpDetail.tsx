import { useLocation, useNavigate } from "react-router-dom";

export default function AgeUpDetail() {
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
    <div className="min-h-screen bg-gray-100">
      <div className="relative h-[450px]">
        <img
          src={game.thumbnail}
          alt={game.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50"></div>

        <button
          onClick={() => navigate(-1)}
          className="absolute top-5 left-5 bg-white px-5 py-2 rounded-full shadow-lg"
        >
          ← Back
        </button>

        <div className="absolute bottom-10 left-10 flex gap-6 items-end">
          <img
            src={game.thumbnail}
            alt={game.title}
            className="w-52 h-52 rounded-3xl shadow-2xl border-4 border-white"
          />

          <div className="text-white">
            <h1 className="text-5xl font-bold">
              {game.title}
            </h1>

            <p className="text-2xl mt-2">
              💰 {game.worth}
            </p>

            <p className="text-lg mt-2">
              🎮 {game.platform}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-10">
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h2 className="text-3xl font-bold mb-4">
            Description
          </h2>

          <p className="text-gray-600 leading-8 text-lg">
            {game.description}
          </p>

          <button className="mt-8 px-10 py-4 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700">
            Claim Giveaway
          </button>
        </div>
      </div>
    </div>
  );
}