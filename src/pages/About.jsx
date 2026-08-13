import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Lightbulb,
  Users,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function About() {
  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                About Our Blog
              </p>

              <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Stories, Ideas & Inspiration
              </h1>

              <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
                Welcome to our blog, a place where ideas become
                stories and stories become inspiration. We share
                useful, thoughtful, and engaging content for curious
                readers.
              </p>
            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Who We Are
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                A space for ideas that matter
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Our blog is created for readers who enjoy discovering
                new ideas, learning useful skills, exploring different
                perspectives, and staying updated with the world
                around them.
              </p>

              <p className="mt-4 text-base leading-8 text-slate-600">
                From technology and business to lifestyle, travel,
                and education, our goal is to make every article
                informative, easy to understand, and enjoyable to
                read.
              </p>

              <Link
                to="/categories"
                className="mt-8 inline-flex items-center gap-2 rounded-full !bg-orange-500 px-6 py-3.5 text-sm font-bold !text-white shadow-md transition-all hover:!bg-orange-600 hover:shadow-lg"
              >
                <span className="!text-white">
                  Explore Our Topics
                </span>

                <ArrowRight
                  size={18}
                  className="!text-white"
                />
              </Link>
            </div>

            {/* Visual Card */}
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-950 p-7 text-white shadow-sm">
                <BookOpen size={30} className="text-orange-400" />

                <h3 className="mt-6 text-xl font-black">
                  Learn
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Discover practical knowledge and ideas that can
                  help you grow.
                </p>
              </div>

              <div className="rounded-3xl bg-orange-500 p-7 text-white shadow-sm">
                <Lightbulb size={30} />

                <h3 className="mt-6 text-xl font-black">
                  Discover
                </h3>

                <p className="mt-3 text-sm leading-6 text-orange-50">
                  Explore fresh perspectives, interesting stories,
                  and useful information.
                </p>
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:col-span-2">
                <Users size={30} className="text-orange-500" />

                <h3 className="mt-6 text-xl font-black text-slate-950">
                  Connect
                </h3>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                  We believe great ideas become even better when
                  people share them. Our blog is built to create a
                  simple and welcoming space for readers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Our Mission
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                Make every read worthwhile
              </h2>

              <p className="mt-6 text-base leading-8 text-slate-600">
                Our mission is to create meaningful content that
                informs, inspires, and helps people discover something
                valuable every time they visit our blog.
              </p>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-3">
              <div className="rounded-3xl bg-[#faf9f6] p-7">
                <h3 className="text-lg font-black text-slate-950">
                  Quality Content
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  We focus on creating useful and easy-to-understand
                  articles for our readers.
                </p>
              </div>

              <div className="rounded-3xl bg-[#faf9f6] p-7">
                <h3 className="text-lg font-black text-slate-950">
                  Different Perspectives
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  We explore different subjects and perspectives to
                  keep our readers curious.
                </p>
              </div>

              <div className="rounded-3xl bg-[#faf9f6] p-7">
                <h3 className="text-lg font-black text-slate-950">
                  Continuous Learning
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Every article is an opportunity to learn something
                  new and useful.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Topics */}
        <section className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="rounded-[2rem] bg-slate-950 px-6 py-12 text-center sm:px-10 lg:px-16">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Keep Exploring
            </p>

            <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-black text-white sm:text-4xl">
              There is always something new to discover.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Explore our categories and find your next favorite
              article.
            </p>

            <Link
              to="/categories"
              className="mt-7 inline-flex items-center gap-2 rounded-full !bg-orange-500 px-6 py-3.5 text-sm font-bold !text-white shadow-md transition-all hover:!bg-orange-400 hover:shadow-xl"
            >
              <span className="!text-white">
                Browse Categories
              </span>

              <ArrowRight
                size={18}
                className="!text-white"
              />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default About;