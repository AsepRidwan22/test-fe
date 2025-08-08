import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FiSearch, FiGrid, FiMenu } from "react-icons/fi";
import Topbar from "../components/Header";

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [tags, setTags] = useState([]);
  const [selectedTag, setSelectedTag] = useState(null);
  const [showAllTags, setShowAllTags] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [gridView, setGridView] = useState(true);

  const limit = 9;
  const totalPages = Math.ceil(total / limit);

  useEffect(() => {
    fetch("https://dummyjson.com/posts/tags")
      .then((res) => res.json())
      .then((data) => {
        const shuffled = [...data].sort(() => 0.5 - Math.random());
        setTags(shuffled);
      });
  }, []);

  useEffect(() => {
    const skip = (page - 1) * limit;

    async function fetchBlogs() {
      let url = "";

      if (searchTerm.trim() !== "") {
        url = `https://dummyjson.com/posts/search?q=${encodeURIComponent(
          searchTerm
        )}&limit=${limit}&skip=${skip}`;
      } else if (selectedTag) {
        url = `https://dummyjson.com/posts/tag/${selectedTag}?limit=${limit}&skip=${skip}&select=title,reactions,userId`;
      } else {
        url = `https://dummyjson.com/posts?limit=${limit}&skip=${skip}&select=title,reactions,userId`;
      }

      const res = await fetch(url);
      const data = await res.json();
      setBlogs(data.posts || []);
      setTotal(data.total || 0);
    }

    fetchBlogs();
  }, [page, selectedTag, searchTerm]);

  const visibleTags = showAllTags ? tags : tags.slice(0, 5);

  return (
    <div className="min-h-screen bg-white">
      <Topbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Left Column */}
          <div className="flex-1">
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-1">Read Blogs</h1>
              <p className="text-sm text-gray-600">
                Displays information, visualizations, graphics and text with a display that is more interesting to explore.
              </p>
              <button className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-black rounded hover:bg-gray-800">
                Write Blog
              </button>
            </div>

            {/* Search & View Switch */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              {/* Search */}
              <div className="relative w-full sm:w-1/2 max-w-md">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => {
                    setPage(1); // Reset page on search
                    setSearchTerm(e.target.value);
                  }}
                  placeholder="Search blogs"
                  className="w-full pl-10 pr-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>

              {/* View Switch */}
              <div className="flex border border-gray-300 rounded overflow-hidden">
                <button
                  onClick={() => setGridView(true)}
                  className={`p-2 ${gridView ? "bg-yellow-400 text-black" : "bg-white text-gray-500"}`}
                >
                  <FiGrid />
                </button>
                <button
                  onClick={() => setGridView(false)}
                  className={`p-2 ${!gridView ? "bg-yellow-400 text-black" : "bg-white text-gray-500"}`}
                >
                  <FiMenu />
                </button>
              </div>
            </div>

            {/* Category Tabs */}
            <div className="flex items-center space-x-6 border-b border-gray-200 pb-2 mb-6 overflow-x-auto">
              <div className="flex items-center space-x-1 text-sm text-gray-600 cursor-pointer">
                <span>All Topics</span>
              </div>
              {["Technology", "Education", "Data Science"].map((category, index) => (
                <div key={index} className="relative pb-1 cursor-pointer">
                  <span
                    className={`text-sm font-medium ${
                      selectedTag === category.toLowerCase() ? "text-gray-900" : "text-gray-500"
                    }`}
                    onClick={() => {
                      setPage(1);
                      setSelectedTag(category.toLowerCase());
                    }}
                  >
                    {category}
                  </span>
                  {selectedTag === category.toLowerCase() && (
                    <span className="absolute left-0 -bottom-0.5 w-full h-1 bg-yellow-400 rounded-full" />
                  )}
                </div>
              ))}
            </div>

            {/* Blog Cards */}
            <div className={gridView ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-6"}>
              {blogs.map((blog) => (
                <div key={blog.id} className="border rounded-lg overflow-hidden shadow-sm">
                  <img
                    src={`https://picsum.photos/800/600?random=${blog.id}`}
                    alt="Blog"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <div className="text-sm text-gray-600 mb-2">User ID: {blog.userId}</div>
                    <h2 className="font-semibold text-lg leading-snug mb-2">{blog.title}</h2>
                    <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                      Reactions: {blog.reactions?.likes ?? 0} Likes, {blog.reactions?.dislikes ?? 0} Dislikes
                    </p>
                    <div className="flex items-center text-xs text-gray-500 space-x-4">
                      <span>Blog ID: {blog.id}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="my-10 flex justify-center items-center space-x-2 text-sm">
              <button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                className={`px-3 py-1 border rounded ${page === 1 ? "text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"}`}
              >
                Prev
              </button>

              <span className="px-3 py-1 border rounded text-gray-700">
                Page {page} of {totalPages}
              </span>

              <button
                onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={page === totalPages}
                className={`px-3 py-1 border rounded ${page === totalPages ? "text-gray-400 cursor-not-allowed" : "hover:bg-gray-100"}`}
              >
                Next
              </button>
            </div>
          </div>

          {/* Right Column */}
          <aside className="w-full lg:w-80 space-y-10">
            <div>
              <h3 className="font-bold mb-2">Recommend Tags</h3>
              <div className="flex flex-wrap gap-2 text-sm">
                {visibleTags.map((tag) => (
                  <span
                    key={tag.slug}
                    onClick={() => {
                      setPage(1);
                      setSelectedTag(tag.slug);
                    }}
                    className={`px-3 py-1 rounded-full cursor-pointer ${
                      selectedTag === tag.slug
                        ? "bg-blue-100 text-blue-700"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {tag.name}
                  </span>
                ))}
              </div>

              {tags.length > 5 && (
                <button
                  onClick={() => setShowAllTags(!showAllTags)}
                  className="mt-2 text-sm text-blue-600 hover:underline"
                >
                  {showAllTags ? "Show Less ←" : "Show All →"}
                </button>
              )}
            </div>

            <div>
              <h3 className="font-bold mb-2">Recently Saved</h3>
              <div className="space-y-4">
                <div>
                  <p className="font-medium text-sm leading-tight">
                    You are Using ChatGPT Wrong! — #1 Mistake 99% of Users Make
                  </p>
                  <div className="text-xs text-gray-500">Jun 15, 08:30:04 • 346 • 23</div>
                </div>
                <div>
                  <p className="font-medium text-sm leading-tight">
                    BlackBerry failed because it was stubborn. Apple could be next.
                  </p>
                  <div className="text-xs text-gray-500">Jun 15, 08:30:04 • 346 • 23</div>
                </div>
                <button className="text-sm text-blue-600 mt-2 hover:underline">See all →</button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
