import React from "react";
import Banner from "../Components/UI/Banner";
import { BlogCard } from "../Components/PageComponents/Events/BlogCard";

function Blog() {
  return (
    <div>
      <Banner />
      <div className="py-16">
        <BlogCard />
      </div>
    </div>
  );
}

export default Blog;
