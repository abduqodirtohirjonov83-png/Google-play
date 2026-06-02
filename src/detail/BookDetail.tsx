
import { useLocation, useNavigate } from "react-router-dom";

export default function BookDetail() {
  const { state: book } = useLocation();
  const navigate = useNavigate();

  if (!book) {
    return <h1>Book not found</h1>;
  }

  return (
    <div className="max-w-6xl mx-auto p-10">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 px-4 py-2 bg-gray-200 rounded-lg"
      >
        ← Back
      </button>

      <div className="flex gap-10">
        <img
          src={
            book.cover_i
              ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
              : "https://via.placeholder.com/300x450"
          }
          alt={book.title}
          className="w-[300px] rounded-2xl shadow-xl"
        />

        <div>
          <h1 className="text-4xl font-bold mb-4">
            {book.title}
          </h1>

          <p className="text-xl text-gray-600 mb-3">
            Author: {book.author_name?.[0] || "Unknown Author"}
          </p>

          <p className="text-lg text-gray-500 mb-3">
            ⭐ 4.5 Rating
          </p>

          <p className="text-lg text-green-600 mb-8">
            Free
          </p>

          <button className="px-8 py-3 bg-green-600 text-white rounded-full">
            Read Now
          </button>
        </div>
      </div>
    </div>
  );
}