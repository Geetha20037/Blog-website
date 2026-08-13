import { useMemo, useState } from "react";
import { Search as SearchIcon, X, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

function Search() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBlogs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) {
      return blogs;
    }

    return blogs.filter((blog) => {
      const searchableText = `
        ${blog.title}
        ${blog.description}
        ${blog.category}
        ${blog.author}
        ${blog.keywords}
        ${blog.content.join(" ")}
      `.toLowerCase();

      return searchableText.includes(query);
    });
  }, [searchTerm]);

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar />

      <main>
        {/* Header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Discover
              </p>

              <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Search Articles
              </h1>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                Search our articles by title, topic, author, or
                keywords.
              </p>

              {/* Search Box */}
              <div className="relative mt-8">
                <div className="pointer-events-none absolute inset-y-0 left-5 flex items-center text-slate-400">
                  <SearchIcon size={21} />
                </div>

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                  placeholder="Search for articles..."
                  className="w-full rounded-2xl border border-slate-200 bg-white py-4 pl-14 pr-14 text-sm text-slate-900 outline-none shadow-sm transition-all placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
                  aria-label="Search articles"
                />

                {searchTerm && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute inset-y-0 right-4 flex items-center justify-center text-slate-400 transition-colors hover:text-slate-900"
                    aria-label="Clear search"
                  >
                    <X size={20} />
                  </button>
                )}
              </div>

              {/* Quick Searches */}
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-medium text-slate-400">
                  Try:
                </span>

                {[
                  "Technology",
                  "Travel",
                  "AI",
                  "Business",
                  "Study",
                ].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchTerm(term)}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                {searchTerm.trim()
                  ? "Search Results"
                  : "Latest Articles"}
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950">
                {filteredBlogs.length}{" "}
                {filteredBlogs.length === 1
                  ? "Article"
                  : "Articles"}
              </h2>

              {searchTerm.trim() && (
                <p className="mt-2 text-sm text-slate-500">
                  Results for{" "}
                  <span className="font-semibold text-slate-700">
                    "{searchTerm}"
                  </span>
                </p>
              )}
            </div>

            {searchTerm && (
              <button
                type="button"
                onClick={clearSearch}
                className="inline-flex items-center gap-2 text-sm font-bold text-slate-700 transition-colors hover:text-orange-600"
              >
                Clear Search
                <X size={16} />
              </button>
            )}
          </div>

          {filteredBlogs.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                />
              ))}
            </div>
          ) : (
            /* No Results */
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-orange-500">
                <SearchIcon size={28} />
              </div>

              <h3 className="mt-6 text-2xl font-black text-slate-950">
                No articles found
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-600">
                We couldn't find any articles matching{" "}
                <span className="font-semibold">
                  "{searchTerm}"
                </span>
                . Try searching for a different keyword.
              </p>

              <button
                type="button"
                onClick={clearSearch}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-orange-600 hover:shadow-lg"
              >
                View All Articles
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </section>

        {/* Search Tips */}
        {!searchTerm && (
          <section className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
              <div className="grid gap-5 md:grid-cols-3">
                <div className="rounded-3xl bg-[#faf9f6] p-6">
                  <h3 className="text-lg font-bold text-slate-950">
                    Search by Topic
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Try words like technology, travel, education,
                    lifestyle, or business.
                  </p>
                </div>

                <div className="rounded-3xl bg-[#faf9f6] p-6">
                  <h3 className="text-lg font-bold text-slate-950">
                    Search by Keyword
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Search terms such as AI, productivity, startup,
                    learning, or adventure.
                  </p>
                </div>

                <div className="rounded-3xl bg-[#faf9f6] p-6">
                  <h3 className="text-lg font-bold text-slate-950">
                    Search by Author
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Enter an author's name to find their published
                    articles.
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Bottom CTA */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8 lg:py-16">
          <div className="rounded-[2rem] bg-slate-950 px-6 py-10 text-center sm:px-10">
            <h2 className="text-2xl font-black text-white sm:text-3xl">
              Looking for something specific?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Browse our categories to discover articles organized
              by topic.
            </p>

            <Link
              to="/categories"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-orange-400 hover:shadow-lg"
            >
              Browse Categories
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Search;