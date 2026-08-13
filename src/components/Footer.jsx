import { Mail, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  const handleContactClick = (e) => {
    e.preventDefault();

    navigate("/contact#contact-form");
  };

  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-2xl font-black text-white"
            >
              Blog<span className="text-orange-500">Space</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              Discover thoughtful stories, useful ideas, and
              inspiring content across different topics.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Home
              </Link>

              <Link
                to="/categories"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Categories
              </Link>

              <Link
                to="/about"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                About
              </Link>

              <Link
                to="/search"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Search
              </Link>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Categories
            </h3>

            <div className="mt-5 flex flex-col gap-3">
              <Link
                to="/categories?category=Technology"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Technology
              </Link>

              <Link
                to="/categories?category=Lifestyle"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Lifestyle
              </Link>

              <Link
                to="/categories?category=Travel"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Travel
              </Link>

              <Link
                to="/categories?category=Education"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Education
              </Link>

              <Link
                to="/categories?category=Business"
                className="text-sm text-slate-400 hover:text-orange-400"
              >
                Business
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h3>

            <p className="mt-5 text-sm leading-6 text-slate-400">
              Have a question or suggestion? We'd love to hear
              from you.
            </p>

            <button
              type="button"
              onClick={handleContactClick}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-orange-600 hover:shadow-lg"
            >
              Contact Us
              <ArrowRight size={16} />
            </button>

            <div className="mt-5 flex items-center gap-2 text-sm text-slate-400">
              <Mail size={16} />
              hello@blogspace.com
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6">
          <p className="text-center text-sm text-slate-500">
            © 2026 BlogSpace. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;