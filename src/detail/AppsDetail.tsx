import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AppDetail() {
  const { id } = useParams();
  const [app, setApp] = useState<any>(null);

  useEffect(() => {
    fetch(`https://www.cheapshark.com/api/1.0/deals/${id}`)
      .then(res => res.json())
      .then(data => setApp(data));
  }, [id]);

  if (!app) {
    return (
      <div className="flex h-screen items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl p-8">
      <div className="flex flex-col gap-8 md:flex-row">
        <img
          src={app.thumbnail}
          alt={app.title}
          className="h-48 w-48 rounded-3xl object-cover shadow-xl"
        />

        <div>
          <h1 className="text-4xl font-bold">
            {app.title}
          </h1>

          <p className="mt-2 text-green-600">
            {app.category}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <span className="rounded-full bg-green-100 px-3 py-1 text-green-700">
              ⭐️ {app.rating}
            </span>

            <span className="text-gray-500">
              100K+ Downloads
            </span>
          </div>

          <button className="mt-6 rounded-full bg-green-600 px-8 py-3 font-medium text-white hover:bg-green-700">
            Install
          </button>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">
          About this app
        </h2>

        <p className="leading-7 text-gray-700">
          {app.description}
        </p>
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-2xl font-semibold">
          Screenshots
        </h2>

        <div className="flex gap-4 overflow-x-auto">
          {app.images?.map((img: string, i: number) => (
            <img
              key={i}
              src={img}
              alt=""
              className="h-64 rounded-2xl object-cover shadow-md"
            />
          ))}
        </div>
      </div>
    </div>
  );
}