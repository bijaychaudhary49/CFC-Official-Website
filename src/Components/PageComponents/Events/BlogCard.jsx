import React from "react";
import { Link } from "react-router-dom";
import blog1 from "../../../assets/BlogImage/js.jpg";
export const blogs = [
  {
    id: 1,
    slug: "getting-started-with-react",
    title: "Getting Started with React",
    excerpt:
      "Learn the basics of React and how to build your first component step by step.",
    coverImage: blog1,

    author: "Bijay Chaudhary",
    date: "2025-01-05",
    readTime: "5 min read",

    tags: ["React", "JavaScript", "Frontend"],

    content: `
      <p>React is a popular JavaScript library for building user interfaces.</p>

      <h2>Why React?</h2>
      <p>React makes it painless to create interactive UIs.</p>

      <h2>Creating Your First Component</h2>
      <p>Components let you split the UI into independent pieces.</p>
    `,
  },

  {
    id: 2,
    slug: "understanding-javascript-closures",
    title: "Understanding JavaScript Closures",
    excerpt:
      "Closures are one of the most powerful but confusing features in JavaScript.",
    coverImage: blog1,

    author: "Bijay Chaudhary",
    date: "2025-01-12",
    readTime: "6 min read",

    tags: ["JavaScript", "Advanced JS"],

    content: `
      <p>A closure is the combination of a function and its lexical environment.</p>

      <h2>How Closures Work</h2>
      <p>Functions remember the scope in which they were created.</p>
    `,
  },
  {
    id: 3,
    slug: "getting-started-with-react",
    title: "Getting Started with React",
    excerpt:
      "Learn the basics of React and how to build your first component step by step.",
    coverImage: blog1,

    author: "Bijay Chaudhary",
    date: "2025-01-05",
    readTime: "5 min read",

    tags: ["React", "JavaScript", "Frontend"],

    content: `
      <p>React is a popular JavaScript library for building user interfaces.</p>

      <h2>Why React?</h2>
      <p>React makes it painless to create interactive UIs.</p>

      <h2>Creating Your First Component</h2>
      <p>Components let you split the UI into independent pieces.</p>
    `,
  },

  {
    id: 4,
    slug: "understanding-javascript-closures",
    title: "Understanding JavaScript Closures",
    excerpt:
      "Closures are one of the most powerful but confusing features in JavaScript.",
    coverImage: blog1,

    author: "Bijay Chaudhary",
    date: "2025-01-12",
    readTime: "6 min read",

    tags: ["JavaScript", "Advanced JS"],

    content: `
      <p>A closure is the combination of a function and its lexical environment.</p>

      <h2>How Closures Work</h2>
      <p>Functions remember the scope in which they were created.</p>
    `,
  },
];

export function BlogCard() {
  return (
    <section className="max-w-7xl mx-auto px-5">
      {/* Optional: Section Header */}
      <div className="mb-12 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Latest Articles
        </h2>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explore our latest insights on React, JavaScript, and modern web
          development.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <article
            key={blog.id}
            className="group flex flex-col bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {/* Tag Overlay */}
              <div className="absolute z-10 top-4 right-4 flex gap-2">
                {blog.tags.slice(0, 1).map((tag) => (
                  <span
                    key={tag}
                    className="bg-white/70 border-2 border-white backdrop-blur-sm shadow-md text-gray-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="absolute inset-0 h-full w-full bg-primary/20"></div>
            </div>

            {/* Content Container */}
            <div className="flex flex-col grow p-6">
              <div className="flex justify-between items-center text-xs text-gray-400 mb-3">
                <span className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {blog.date}
                </span>
                <span>{blog.readTime}</span>
              </div>

              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-secondary transition-colors">
                {blog.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                {blog.excerpt}
              </p>

              {/* CTA Button */}
            <div className="mt-auto pt-6 border-t border-slate-50">
          <Link
            to={`/blog/${blog.slug}`}
            className="inline-flex items-center text-sm font-bold text-slate-900 group/link"
          >
            <span className="relative">
              Read Article
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover/link:w-full" />
            </span>
            <svg
              className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/link:translate-x-2 text-secondary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
