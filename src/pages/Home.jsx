import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Sparkles,
  UserRound,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

function Home() {
  const featuredBlog = blogs[0];
  const recentBlogs = blogs.slice(1, 7);

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar />

      <main>
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              
              <div>
                <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                  <Sparkles size={15} />
                  Featured Story
                </div>

                <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  {featuredBlog.title}
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                  {featuredBlog.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <UserRound size={17} />
                    {featuredBlog.author}
                  </div>

                  <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                    <CalendarDays size={17} />
                    {featuredBlog.date}
                  </div>
                </div>

                <Link
                  to={`/blog/${featuredBlog.slug}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full !bg-orange-500 px-7 py-3.5 text-sm font-bold !text-white shadow-md transition-all duration-200 hover:!bg-orange-600 hover:shadow-xl"
                >
                  Read Featured Story
                  <ArrowRight size={18} className="!text-white" />
                </Link>
              </div>

              <Link
                to={`/blog/${featuredBlog.slug}`}
                className="group relative overflow-hidden rounded-[2rem]"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-[2rem]">
                  <img
                    src={featuredBlog.image}
                    alt={featuredBlog.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="absolute bottom-5 left-5">
                  <span className="rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-orange-600 shadow-lg">
                    {featuredBlog.category}
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Latest Articles
              </p>

              <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Recent Stories
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Fresh ideas, practical tips, and interesting stories
                from our latest articles.
              </p>
            </div>

            <Link
              to="/categories"
              className="inline-flex items-center gap-2 rounded-full !bg-orange-500 px-5 py-3 text-sm font-bold !text-white shadow-md transition-all hover:!bg-orange-600 hover:shadow-lg"
            >
              <span className="!text-white">Explore all posts</span>
              <ArrowRight size={17} className="!text-white" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recentBlogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <div className="overflow-hidden rounded-[2rem] bg-slate-950 px-6 py-12 text-center sm:px-10 lg:px-16">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Stay Curious
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black tracking-tight text-white sm:text-4xl">
              Discover something worth reading every week.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Explore thoughtful stories and useful ideas across
              technology, lifestyle, travel, education, and business.
            </p>

            <Link
              to="/categories"
              className="mt-7 inline-flex items-center gap-2 rounded-full !bg-orange-500 px-6 py-3.5 text-sm font-bold !text-white shadow-md transition-all hover:!bg-orange-400 hover:shadow-xl"
            >
              <span className="!text-white">Explore Categories</span>
              <ArrowRight size={18} className="!text-white" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;