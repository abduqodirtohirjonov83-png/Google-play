

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";




interface Book {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
}

export default function Books() {
  const [topBooks, setTopBooks] = useState<Book[]>([]);
  const [newBooks, setNewBooks] = useState<Book[]>([]);
  const [chartBooks, setChartBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const sliderRef1 = useRef<HTMLDivElement>(null);
  const sliderRef2 = useRef<HTMLDivElement>(null);
  const sliderRef3 = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([
      fetch("https://openlibrary.org/search.json?q=harry+potter")
        .then((res) => res.json()),

      fetch("https://openlibrary.org/search.json?q=programming")
        .then((res) => res.json()),

      fetch("https://openlibrary.org/search.json?q=science")
        .then((res) => res.json()),
    ])
      .then(([top, newest, charts]) => {
        setTopBooks(top.docs.slice(0, 20));
        setNewBooks(newest.docs.slice(0, 20));
        setChartBooks(charts.docs.slice(0, 20));
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const scroll = (
    ref: React.RefObject<HTMLDivElement>,
    direction: number
  ) => {
    ref.current?.scrollBy({
      left: direction * 900,
      behavior: "smooth",
    });
  };

  const BookSection = ({
    title,
    books,
    sliderRef,
  }: {
    title: string;
    books: Book[];
    sliderRef: React.RefObject<HTMLDivElement>;
  }) => (
    <section className="relative">
      <h2 className="mb-6 text-3xl font-normal text-gray-900">
        {title}
      </h2>

      <button
        onClick={() => scroll(sliderRef, -1)}
        className="absolute left-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl hover:bg-gray-100"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={() => scroll(sliderRef, 1)}
        className="absolute right-0 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-xl hover:bg-gray-100"
      >
        <ChevronRight size={24} />
      </button>

      <div
        ref={sliderRef}
        className="flex gap-6 overflow-x-auto scroll-smooth pb-4 scrollbar-hide"
      >
        {/* {books.map((book) => (
          <div
  key={book.key}
  onClick={() =>
    navigate(`/book/${encodeURIComponent(book.key)}`, {
      state: book,
    })
  }
  className="min-w-[180px] flex-shrink-0 cursor-pointer"
>
            <img
              src={
  book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/180x260?text=No+Cover"
}
              alt={book.title}
              className="h-[260px] w-[180px] rounded-lg object-cover shadow-md transition duration-300 hover:scale-105 hover:shadow-xl"
            />

            <h3 className="mt-3 line-clamp-2 text-[15px] font-medium text-gray-900">
              {book.title}
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              {book.author_name?.[0] || "Unknown Author"}
            </p>

            <div className="mt-1 flex items-center gap-1 text-sm text-gray-500">
              ⭐️ 4.5
              <span className="ml-2 text-green-600">Free</span>
            </div>
          </div>
        ))} */}
        {books.flatMap((book, index) => {
  const items = [
    <div
      key={book.key}
      onClick={() =>
        navigate(`/book/${encodeURIComponent(book.key)}`, {
          state: book,
        })
      }
      className="group min-w-[180px] flex-shrink-0 cursor-pointer"
    >
      <div className="overflow-hidden rounded-xl">
        <img
         src={
  book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : "https://via.placeholder.com/180x260?text=No+Cover"
}
          alt={book.title}
          className="h-[260px] w-[180px] rounded-xl object-cover shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl"
        />
      </div>

      <h3 className="mt-3 line-clamp-2 text-[15px] font-medium text-gray-900">
        {book.title}
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        {book.author_name?.[0] || "Unknown Author"}
      </p>

      <div className="mt-2 flex items-center gap-2">
        <span className="text-yellow-500">⭐️ 4.5</span>
        <span className="text-green-600 font-medium">Free</span>
      </div>
    </div>,
  ];

  if ((index + 1) % 4 === 0) {
    items.push(
      <div
        key={`promo-${index}`}
        className="min-w-[220px] flex-shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 p-5 text-white shadow-xl"
      >
        <div className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs">
          Limited Offer
        </div>

        <h3 className="text-xl font-bold">
          Premium Collection
        </h3>

        <p className="mt-2 text-sm text-white/80">
          Discover bestselling books and exclusive releases.
        </p>

        <div className="mt-6">
          <span className="text-2xl font-bold">$9.99</span>
          <span className="ml-2 text-sm line-through text-white/60">
            $19.99
          </span>
        </div>

        <button className="mt-5 rounded-xl bg-white px-4 py-2 font-medium text-indigo-700 transition hover:bg-gray-100">
          View Offer
        </button>
      </div>
    );
  }

  return items;
})}
      </div>
    </section>
  );

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-white px-8 py-10">
      <BookSection
        title="Top-selling ebooks"
        books={topBooks}
        sliderRef={sliderRef1}
      />

      <div className="h-16" />

      <BookSection
        title="New release ebooks"
        books={newBooks}
        sliderRef={sliderRef2}
      />

      <div className="h-16" />

      <BookSection
        title="Top charts"
        books={chartBooks}
        sliderRef={sliderRef3}
      />
    </div>
  );
}