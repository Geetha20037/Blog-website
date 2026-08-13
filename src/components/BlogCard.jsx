import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, UserRound } from "lucide-react";

function BlogCard({ blog }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <Link to={`/blog/${blog.slug}`} className="block overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={blog.image}
            alt={blog.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute left-4 top-4">
            <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-orange-600 shadow-sm backdrop-blur-sm">
              {blog.category}
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <h3 className="line-clamp-2 text-xl font-bold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-orange-600">
          <Link to={`/blog/${blog.slug}`}>
            {blog.title}
          </Link>
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
          {blog.description}
        </p>

        {/* Author and Date */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <UserRound size={14} />
            <span>{blog.author}</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <CalendarDays size={14} />
            <span>{blog.date}</span>
          </div>
        </div>

        {/* Read More */}
        <Link
          to={`/blog/${blog.slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition-all duration-200 hover:gap-3 hover:text-orange-600"
        >
          Read More
          <ArrowRight size={17} />
        </Link>
      </div>
    </article>
  );
}

export default BlogCard;