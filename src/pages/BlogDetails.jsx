import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  UserRound,
  Tag,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BlogCard from "../components/BlogCard";
import blogs from "../data/blogs";

function BlogDetails() {
  const { slug } = useParams();

  const blog = blogs.find((item) => item.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#faf9f6]">
        <Navbar />

        <main className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-5 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
              Article Not Found
            </p>

            <h1 className="mt-3 text-4xl font-black text-slate-950">
              We couldn't find that article.
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-slate-600">
              The article you are looking for may have been removed or
              the link may be incorrect.
            </p>

            <Link
              to="/"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-orange-600"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  const relatedBlogs = blogs
    .filter(
      (item) =>
        item.category === blog.category && item.id !== blog.id
    )
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar />

      <main>
        {/* Article Header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            
            {/* Back Button */}
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 transition-colors hover:text-orange-600"
            >
              <ArrowLeft size={17} />
              Back to articles
            </Link>

            {/* Category */}
            <div className="mt-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-600">
                <Tag size={14} />
                {blog.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              {blog.title}
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
              {blog.description}
            </p>

            {/* Author + Date */}
            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <UserRound size={17} />
                {blog.author}
              </div>

              <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
                <CalendarDays size={17} />
                {blog.date}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-3xl">
              <img
                src={blog.image}
                alt={blog.title}
                className="aspect-[16/8] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
            
            {/* Main Article */}
            <article className="mx-auto w-full max-w-3xl">
              <div className="space-y-6">
                {blog.content.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base leading-8 text-slate-700 sm:text-lg sm:leading-9"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Article End */}
              <div className="mt-10 border-t border-slate-200 pt-7">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition-all hover:bg-orange-600"
                >
                  Explore More Articles
                  <ArrowRight size={17} />
                </Link>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="h-fit lg:sticky lg:top-28">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-600">
                  About this article
                </p>

                <h2 className="mt-3 text-xl font-bold text-slate-950">
                  {blog.category}
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Written by {blog.author} and published on{" "}
                  {blog.date}.
                </p>

                <div className="mt-5 border-t border-slate-100 pt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Keywords
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {blog.keywords
                      .split(" ")
                      .slice(0, 8)
                      .map((keyword, index) => (
                        <span
                          key={`${keyword}-${index}`}
                          className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
                        >
                          {keyword}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Posts */}
        {relatedBlogs.length > 0 && (
          <section className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
              <div className="mb-10">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                  Keep Reading
                </p>

                <h2 className="mt-2 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                  Related Articles
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  More stories from the {blog.category} category.
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                {relatedBlogs.map((relatedBlog) => (
                  <BlogCard
                    key={relatedBlog.id}
                    blog={relatedBlog}
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default BlogDetails;