"use client";
import { useState, useEffect } from "react";
import Head from "next/head";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-tr from-gray-900 via-slate-800 to-gray-900 text-white font-sans">
      <Head>
        <title>Poornima.N | Full Stack Developer</title>
        <meta name="description" content="Portfolio of Poornima.N – Full Stack Developer & UI/UX Designer." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0f172a" />
      </Head>

      {/* Navbar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? "bg-gray-800/90 shadow-lg backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-semibold tracking-wide text-white">
              Poornima.N
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 text-sm">
              {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white hover:text-indigo-400 transition duration-200"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <div className="space-y-1">
                <div className={`w-6 h-0.5 bg-white transition ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`} />
                <div className={`w-6 h-0.5 bg-white transition ${isMenuOpen ? "opacity-0" : ""}`} />
                <div className={`w-6 h-0.5 bg-white transition ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden px-4 py-2 transition-all bg-gray-800/95 backdrop-blur ${
            isMenuOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
          } overflow-hidden`}
        >
          {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block py-2 text-white hover:text-indigo-400 transition"
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <main className="pt-32 min-h-screen flex flex-col items-center justify-center text-center px-4">
        {/* Profile image placeholder */}
        <div className="mb-8 w-40 h-40 bg-gradient-to-br from-indigo-400 to-pink-400 p-1 rounded-full">
          <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center text-5xl">
            👩‍💻
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I'm{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">
            Poornima.N
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 mb-4">
          Full Stack Developer & UI/UX Designer
        </p>

        <p className="text-md text-gray-400 max-w-xl mb-8">
          I build thoughtful, user-friendly digital experiences with clean code and beautiful design.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="#projects"
            className="px-6 py-3 bg-indigo-600 text-white rounded-full shadow hover:bg-indigo-500 transition"
          >
            View My Work
          </a>
          <a
            href="/poornima_cv.pdf"
            download
            className="px-6 py-3 border border-indigo-400 text-indigo-400 rounded-full hover:bg-indigo-500 hover:text-white transition"
          >
            Download CV
          </a>
        </div>

        {/* Social icons */}
        <div className="flex gap-6 justify-center mt-4">
          {[
            { icon: "🐙", label: "GitHub", url: "https://github.com/poorniman" },
            { icon: "💼", label: "LinkedIn", url: "https://linkedin.com/in/poorniman" },
            { icon: "🐦", label: "Twitter", url: "https://twitter.com/poornima_dev" },
            { icon: "📧", label: "Email", url: "mailto:poornima@example.com" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.url}
              aria-label={item.label}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 flex items-center justify-center text-xl bg-white/10 rounded-full hover:bg-indigo-500 hover:scale-110 transform transition"
            >
              {item.icon}
            </a>
          ))}
        </div>
      </main>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 border-2 border-gray-500 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-gray-400 rounded-full mt-1" />
        </div>
      </div>
    </div>
  );
}
