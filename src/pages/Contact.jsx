import { useEffect, useState } from "react";
import {
  CheckCircle,
  Mail,
  MapPin,
  Send,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Automatic scroll when opened from Footer Contact Us
  useEffect(() => {
    const scrollToContact = () => {
      const element = document.getElementById("contact-form");

      if (!element) {
        return false;
      }

      const headerOffset = 80;

      const elementPosition =
        element.getBoundingClientRect().top;

      const offsetPosition =
        elementPosition +
        window.scrollY -
        headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      return true;
    };

    if (window.location.hash === "#contact-form") {
      // Try after the page has rendered
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          scrollToContact();
        });
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "auto",
      });
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Please enter a subject.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message =
        "Message should contain at least 10 characters.";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#faf9f6]">
      <Navbar />

      <main>
        {/* Page Header */}
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Get In Touch
              </p>

              <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
                Contact Us
              </h1>

              <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                Have a question, suggestion, or feedback?
                We'd love to hear from you.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact-form"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-14 sm:px-6 lg:px-8 lg:py-20"
        >
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">

            {/* Left Side */}
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-600">
                Let's Talk
              </p>

              <h2 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">
                We'd love to hear from you
              </h2>

              <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base">
                Whether you have a question about our articles,
                want to share an idea, or simply want to say hello,
                feel free to reach out.
              </p>

              {/* Email */}
              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <Mail size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-950">
                    Email
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    hello@blogspace.com
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="mt-4 flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <MapPin size={20} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-950">
                    Location
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Bengaluru, India
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

              <div className="mb-7">
                <h2 className="text-2xl font-black text-slate-950">
                  Send a Message
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Fill out the form below and we'll get back to
                  you soon.
                </p>
              </div>

              {/* Success Message */}
              {submitted && (
                <div className="mb-6 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-green-700">
                  <CheckCircle
                    size={20}
                    className="mt-0.5 shrink-0"
                  />

                  <div>
                    <p className="font-bold">
                      Message sent successfully!
                    </p>

                    <p className="mt-1 text-sm">
                      Thank you for contacting us. We'll get back
                      to you soon.
                    </p>
                  </div>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5"
              >
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-orange-100 ${
                      errors.name
                        ? "border-red-400"
                        : "border-slate-200 focus:border-orange-400"
                    }`}
                  />

                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Email
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-orange-100 ${
                      errors.email
                        ? "border-red-400"
                        : "border-slate-200 focus:border-orange-400"
                    }`}
                  />

                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-orange-100 ${
                      errors.subject
                        ? "border-red-400"
                        : "border-slate-200 focus:border-orange-400"
                    }`}
                  />

                  {errors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-red-500">
                      {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className={`w-full resize-none rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-orange-100 ${
                      errors.message
                        ? "border-red-400"
                        : "border-slate-200 focus:border-orange-400"
                    }`}
                  />

                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl !bg-orange-500 px-6 py-3.5 text-sm font-bold !text-white shadow-md transition-all hover:!bg-orange-600 hover:shadow-lg"
                >
                  <span className="!text-white">
                    Send Message
                  </span>

                  <Send
                    size={17}
                    className="!text-white"
                  />
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Contact;