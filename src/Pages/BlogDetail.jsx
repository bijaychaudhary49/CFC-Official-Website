import { useParams, Link } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { blogs } from "../Components/PageComponents/Events/BlogCard";

function BlogDetail() {
  const { slug } = useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog)
    return (
      <div className="py-20 text-center text-2xl font-bold text-gray-400">
        Article not found.
      </div>
    );

  // Find "Next Post" for the bottom navigation
  const currentIndex = blogs.findIndex((b) => b.id === blog.id);
  const nextBlog = blogs[currentIndex + 1] || blogs[0];
  const prevBlog = blogs[currentIndex - 1] || blogs[blogs.length - 1];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Header */}
      <header className="relative pt-20 pb-10 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6">
          <Link
            to="/blog"
            className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 mb-8 group"
          >
            <svg
              className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Feed
          </Link>

          <div className="flex gap-2 mb-4">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="text-[10px] uppercase tracking-widest font-bold px-2 py-1 bg-blue-600 text-white rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-6xl font-black text-primary leading-tight mb-6">
            {blog.title}
          </h1>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-linear-to-tr from-blue-600 to-indigo-400 flex items-center justify-center text-white font-bold shadow-lg">
              {blog.author[0]}
            </div>
            <div>
              <p className="font-bold text-gray-900">{blog.author}</p>
              <p className="text-sm text-gray-500">
                {new Date(blog.date).toDateString()} • {blog.readTime}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* 3. Main Content Layout */}
      <main className="max-w-7xl mx-auto px-5 py-12 grid items- grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Floating/Sticky Share Bar */}
        <aside className="lg:col-span-2">
          <div
            className="
               /* Desktop: Sticky Left Sidebar */
               hidden lg:flex gap-2 p-2 items-center lg:sticky lg:top-32 lg:left-0 lg:translate-x-0 lg:flex-col lg:bg-transparent lg:shadow-none lg:border-none lg:p-0
            "
          >
            <p className="hidden lg:block text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 text-center">
              Share
            </p>

            {[
              {
                icon: <FaFacebookF />,
                color: "hover:bg-blue-600",
                label: "Facebook",
              },
              {
                icon: <FaLinkedinIn />,
                color: "hover:bg-blue-700",
                label: "LinkedIn",
              },
              {
                icon: <FaTwitter />,
                color: "hover:bg-black",
                label: "Twitter",
              },
              {
                icon: <FaInstagram />,
                color: "hover:bg-pink-600",
                label: "Instagram",
              },
            ].map((social, idx) => (
              <button
                key={idx}
                aria-label={`Share on ${social.label}`}
                className={`w-12 h-12 lg:w-11 lg:h-11 cursor-pointer rounded-full border border-gray-100 lg:border-gray-200 flex items-center justify-center text-gray-500 bg-white hover:text-white transition-all duration-300 ${social.color} hover:scale-110 lg:hover:shadow-lg`}
              >
                <span className="text-lg lg:text-base">{social.icon}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Article Body */}
        <article className="lg:col-span-7">
          {/* 1. Immersive Media Section */}
          <div className="relative mb-16 group">
            <div className="absolute -inset-1 bg-linear-to-r from-primary/20 to-purple-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition duration-1000"></div>
            <figure className="relative">
              <div className="overflow-hidden rounded-lg shadow-2xl bg-gray-100">
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <figcaption className="mt-6 flex items-center justify-center gap-3 text-xs uppercase tracking-[0.2em] text-gray-400 font-semibold">
                <span className="w-8 h-1 bg-gray-200"></span>
                Image credits: {blog.author}
                <span className="w-8 h-1 bg-gray-200"></span>
              </figcaption>
            </figure>
          </div>

          {/* 2. Content Body with Enhanced Typography */}
          <div className="relative">
            {/* Decorative background element for large screens */}
            <div className="hidden xl:block absolute -left-20 top-0 text-gray-50 text-9xl font-black -z-10 select-none">
              {blog.title.charAt(0)}
            </div>

            <div
              className="prose prose-lg md:prose-xl prose-slate max-w-none
                /* Customizing the Typography Plugin */
                prose-first-letter:text-8xl prose-first-letter:font-black 
                prose-first-letter:text-primary prose-first-letter:mr-4 
                prose-first-letter:float-left prose-first-letter:leading-[0.7]
                
                prose-headings:font-black prose-headings:tracking-tight prose-headings:text-gray-950
                prose-h2:text-4xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:flex prose-h2:items-center prose-h2:gap-4
                prose-h2:before:content-[''] prose-h2:before:w-2 prose-h2:before:h-8 prose-h2:before:bg-primary prose-h2:before:rounded-full
                
                prose-p:text-gray-600 prose-p:leading-[1.8] prose-p:mb-10
                
                prose-strong:text-gray-900 prose-strong:font-extrabold
                
                prose-blockquote:not-italic prose-blockquote:font-bold 
                prose-blockquote:text-3xl prose-blockquote:tracking-tight
                prose-blockquote:text-gray-900 prose-blockquote:border-none 
                prose-blockquote:relative prose-blockquote:px-0 prose-blockquote:my-16
                prose-blockquote:before:content-['“'] prose-blockquote:before:text-primary/20 prose-blockquote:before:text-9xl prose-blockquote:before:absolute prose-blockquote:before:-top-12 prose-blockquote:before:-left-8
                
                prose-img:rounded-3xl prose-img:shadow-2xl prose-img:my-16
                
                 prose-code:text-primary prose-code:bg-primary/5 prose-code:px-2 prose-code:py-0.5 prose-code:rounded-lg prose-code:font-bold prose-code:before:content-none prose-code:after:content-none"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* 3. Modern Author Signature Card */}
            <div className="mt-24 relative">
              <div className="absolute inset-0 bg-linear-to-r from-primary/5 to-transparent rounded-4xl -rotate-1"></div>
              <div className="relative p-10 rounded-4xl border border-gray-100 bg-white/80 backdrop-blur-sm shadow-xl flex flex-col md:flex-row items-center gap-8">
                <div className="relative shrink-0">
                  <div className="w-24 h-24 rounded-2xl bg-primary flex items-center justify-center text-white text-4xl font-black shadow-2xl shadow-primary/30 transform transition-transform hover:rotate-6">
                    {blog.author[0]}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full"></div>
                </div>

                <div className="text-center md:text-left">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2">
                    The Author
                  </p>
                  <h4 className="text-2xl font-black text-gray-900 mb-3 tracking-tight">
                    {blog.author}
                  </h4>
                  <p className="text-gray-500 leading-relaxed max-w-md italic">
                    "Crafting digital experiences at the intersection of design
                    and code. Passionate about teaching and building the modern
                    web."
                  </p>
                  <div className="mt-6 flex justify-center md:justify-start gap-4">
                    <button className="text-sm font-bold text-gray-900 hover:text-primary transition-colors">
                      Follow
                    </button>
                    <span className="text-gray-200">|</span>
                    <button className="text-sm font-bold text-gray-900 hover:text-primary transition-colors">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Right Sidebar (Newsletter or Related) */}
        <aside className="lg:col-span-3">
          <div className="sticky top-32 p-6 bg-gray-50 rounded-lg border border-gray-100">
            <h4 className="font-bold text-gray-900 mb-2">Subscribe to News</h4>
            <p className="text-sm text-gray-500 mb-4">
              Get the latest {blog.tags[0]} updates delivered to your inbox.
            </p>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full px-4 py-3 rounded-full border border-gray-200 mb-3 text-sm focus:outline-none focus:ring focus:ring-primary"
            />
            <button className="w-full py-3 bg-primary text-white rounded-full text-sm font-bold hover:bg-transparent hover:text-primary border cursor-pointer transition-colors">
              Join Now
            </button>
          </div>
        </aside>

        {/* Share in medium device */}
        <aside className="p-6 bg-gray-50 rounded-lg border border-gray-100 lg:hidden">
          <p className="text-base font-black text-gray-400 uppercase tracking-[0.2em] mb-4">
            Share
          </p>
          <div
            className="
               flex flex-row lg:hidden items-center gap-2 p-2 bg-white/80 backdrop-blur-md rounded-full border border-gray-100
            "
          >
            {[
              {
                icon: <FaFacebookF />,
                color: "bg-blue-600 text-white",
                label: "Facebook",
              },
              {
                icon: <FaLinkedinIn />,
                color: "bg-[#0177b5] text-white",
                label: "LinkedIn",
              },
              {
                icon: <FaTwitter />,
                color: "bg-black text-white",
                label: "Twitter",
              },
              {
                icon: <FaInstagram />,
                color:
                  "bg-linear-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white",
                label: "Instagram",
              },
            ].map((social, idx) => (
              <button
                key={idx}
                aria-label={`Share on ${social.label}`}
                className={`w-12 h-12 lg:w-11 lg:h-11 cursor-pointer rounded-full border border-gray-100 lg:border-gray-200 flex items-center justify-center duration-300 ${social.color}`}
              >
                <span className="text-lg lg:text-base">{social.icon}</span>
              </button>
            ))}
          </div>
        </aside>
      </main>

      {/* 4. Next Post Navigation */}
      <section className="mt-20 border-t border-gray-100">
        <div className="grid md:grid-cols-2">
          {/* Previous Post */}
          <Link
            to={prevBlog ? `/blog/${prevBlog.slug}` : "#"}
            className={`group relative p-10 md:p-16 flex flex-col items-start justify-center transition-all duration-500 overflow-hidden border-b md:border-b-0 md:border-r border-gray-100 ${
              !prevBlog ? "opacity-50 cursor-not-allowed" : "hover:bg-gray-50"
            }`}
          >
            {prevBlog && (
              <>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-4 flex items-center gap-2">
                  <svg
                    className="w-4 h-4 transition-transform group-hover:-translate-x-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 16l-4-4m0 0l4-4m-4 4h18"
                    />
                  </svg>
                  Previous
                </span>
                <h4 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {prevBlog.title}
                </h4>
                {/* Subtle Background Number */}
                <span className="absolute -bottom-4 -left-4 text-9xl font-black text-gray-100/50 select-none group-hover:text-blue-100/30 transition-colors">
                  PREV
                </span>
              </>
            )}
          </Link>

          {/* Next Post */}
          <Link
            to={nextBlog ? `/blog/${nextBlog.slug}` : "#"}
            className={`group relative p-10 md:p-16 flex flex-col items-end text-right justify-center transition-all duration-500 overflow-hidden ${
              !nextBlog
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-gray-950 hover:text-white"
            }`}
          >
            {nextBlog && (
              <>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500 mb-4 flex items-center gap-2">
                  Next
                  <svg
                    className="w-4 h-4 transition-transform group-hover:translate-x-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
                <h4 className="text-xl md:text-2xl font-bold transition-colors">
                  {nextBlog.title}
                </h4>
                {/* Subtle Background Number */}
                <span className="absolute -bottom-4 -right-4 text-9xl font-black text-gray-100/50 select-none group-hover:text-white/5 transition-colors">
                  NEXT
                </span>
              </>
            )}
          </Link>
        </div>

        {/* Final "Back to List" link */}
        <div className="py-12 flex justify-center bg-gray-50">
          <Link
            to="/blog"
            className="px-8 py-3 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:bg-white hover:shadow-md transition-all uppercase tracking-widest"
          >
            Back to all articles
          </Link>
        </div>
      </section>
    </div>
  );
}

export default BlogDetail;
