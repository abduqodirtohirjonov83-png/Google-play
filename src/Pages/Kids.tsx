import { Link, Outlet } from "react-router-dom";

const Kids = () => {
  return (
    <div className="flex flex-col min-h-screen">
  
      <div className="flex flex-col items-center gap-6 py-6">
        <img src="/logo.png" alt="Logo" />

        <h1 className="text-2xl font-bold text-center">
          Teacher Approved apps & games
        </h1>

        <div className="flex flex-row items-center gap-4">
          <Link to="allage">
            <button className="px-6 py-3 rounded-full border hover:bg-green-200 hover:text-green-900 transition">
              All age up to 12
            </button>
          </Link>

          <Link to="ageup">
            <button className="px-6 py-3 rounded-full border hover:bg-green-200 hover:text-green-900 transition">
              Age up to 5
            </button>
          </Link>

          <Link to="ages">
            <button className="px-6 py-3 rounded-full border hover:bg-green-200 hover:text-green-900 transition">
              Age 6-8
            </button>
          </Link>
        </div>
      </div>

      <div className="mx-6 mb-8 bg-cyan-400 rounded-3xl overflow-hidden">
        <div className="flex items-center justify-between p-10">
          <div>
            <h2 className="text-4xl font-bold mb-2">
              Explore Emotions
            </h2>

            <p className="text-lg">
              Play-based apps to support kids' wellbeing
            </p>
          </div>

          <img
            src="https://cdn-icons-png.flaticon.com/512/3468/3468377.png"
            alt="Kids"
            className="w-64 hidden md:block"
          />
        </div>
      </div>

      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default Kids;