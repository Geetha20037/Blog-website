import { useMemo, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  GraduationCap,
  Laptop,
  MapPin,
  Sparkles,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

const categories = [
  {
    name: "Technology",
    description: "Explore technology, AI, innovation, and digital trends.",
    icon: Laptop,
  },
  {
    name: "Lifestyle",
    description: "Discover habits, wellness, productivity, and everyday ideas.",
    icon: Sparkles,
  },
  {
    name: "Travel",
    description: "Find travel inspiration, destinations, and useful travel tips.",
    icon: MapPin,
  },
  {
    name: "Education",
    description: "Learn about study techniques, skills, and continuous learning.",
    icon: GraduationCap,
  },
  {
    name: "Business",
    description: "Explore entrepreneurship, growth, marketing, and business ideas.",
    icon: BriefcaseBusiness,
  },
];

function Categories() {
  const [searchParams, setSearchParams] = useSearchParams();

  const articlesRef = useRef(null);

  const selectedCategory = searchParams.get("category") || "All";

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") {
      return blogs;
    }

    return blogs.filter(
      (blog) => blog.category === selectedCategory
    );
  }, [selectedCategory]);

  const handleCategoryChange = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({
        category: category,
      });
    }

    // Scroll to articles after selecting category
    setTimeout(() => {
      articlesRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar />

      <main>
        {/* Header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Explore
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Browse by Category
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              Explore our collection of stories and discover articles
              based on topics that interest you.
            </p>
          </div>
        </section>

        {/* Category Buttons */}
        <section className="mx-auto max-w-7xl px-5 pt-10 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleCategoryChange("All")}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                selectedCategory === "All"
                  ? "!bg-orange-500 !text-white shadow-md"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-600"
              }`}
            >
              All Posts
            </button>

            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <button
                  key={category.name}
                  type="button"
                  onClick={() =>
                    handleCategoryChange(category.name)
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-all ${
                    selectedCategory === category.name
                      ? "!bg-orange-500 !text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  <Icon size={16} />

                  {category.name}
                </button>
              );
            })}
          </div>
        </section>

        {/* Articles */}
        <section
          ref={articlesRef}
          className="scroll-mt-24 mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8"
        >
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                {selectedCategory === "All"
                  ? "All Stories"
                  : selectedCategory}
              </p>

              <h2 className="mt-2 text-3xl font-black text-slate-950">
                {filteredBlogs.length}{" "}
                {filteredBlogs.length === 1
                  ? "Article"
                  : "Articles"}
              </h2>
            </div>

            {selectedCategory !== "All" && (
              <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className="inline-flex items-center gap-2 rounded-full !bg-orange-500 px-5 py-3 text-sm font-bold !text-white shadow-md hover:!bg-orange-600"
              >
                <span className="!text-white">
                  View all articles
                </span>

                <ArrowRight
                  size={17}
                  className="!text-white"
                />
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
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center">
              <h3 className="text-2xl font-black text-slate-950">
                No articles found
              </h3>

              <button
                type="button"
                onClick={() => handleCategoryChange("All")}
                className="mt-6 inline-flex items-center gap-2 rounded-full !bg-orange-500 px-6 py-3 !text-white"
              >
                <span className="!text-white">
                  View All Posts
                </span>

                <ArrowRight
                  size={17}
                  className="!text-white"
                />
              </button>
            </div>
          )}
        </section>

        {/* Explore Topics */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Topics
            </p>

            <h2 className="mt-2 text-3xl font-black text-slate-950">
              Explore Topics
            </h2>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {categories.map((category) => {
                const Icon = category.icon;

                return (
                  <button
                    key={category.name}
                    type="button"
                    onClick={() =>
                      handleCategoryChange(category.name)
                    }
                    className="group rounded-3xl border border-slate-200 bg-[#faf9f6] p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-orange-200 hover:bg-orange-50 hover:shadow-lg"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-orange-500 shadow-sm">
                      <Icon size={22} />
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-slate-950">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-slate-500">
                      {category.description}
                    </p>

                    <span className="mt-4 inline-flex items-center gap-1 rounded-full !bg-orange-500 px-4 py-2 text-xs font-bold !text-white shadow-sm group-hover:!bg-orange-600">
                      <span className="!text-white">
                        Explore
                      </span>

                      <ArrowRight
                        size={14}
                        className="!text-white transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Categories;