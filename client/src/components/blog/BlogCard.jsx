import React from "react";
import "../../styles/BlogCard.css";

const BlogCard = ({ blog }) => {
  return (
    <div className="blog-card">
      <h3>{blog.title}</h3>
      <p>By {blog.author}</p>
      <button>Read More</button>
    </div>
  );
};

export default BlogCard;
