import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../services/api";
import "./CreatePost.css";

const CreatePost = () => {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: "General",
    tags: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const categories = [
    "General",
    "Career",
    "Health",
    "Education",
    "Support",
    "Events",
    "Success Stories",
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear error when user starts typing
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: "",
      });
    }
  };

  const validate = () => {
    let temp = {};
    temp.title = formData.title ? "" : "Title is required";
    temp.content = formData.content ? "" : "Content is required";
    temp.category = formData.category ? "" : "Please select a category";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validate()) {
      setLoading(true);
      try {
        const postData = {
          ...formData,
          tags: formData.tags.split(",").map(tag => tag.trim()).filter(tag => tag),
        };
        await createPost(postData);
        alert("Post created successfully!");
        navigate("/dashboard");
      } catch (error) {
        setErrors({
          general: error.response?.data?.message || "Failed to create post. Please try again.",
        });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="create-post-container">
      <div className="create-post-card">
        <h2>Create a New Post</h2>
        <p>Share your thoughts, experiences, or ask for help from the veteran community.</p>

        {errors.general && (
          <div className="error" style={{ textAlign: "center", marginBottom: "1rem" }}>
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Post Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="Enter an engaging title for your post"
              value={formData.title}
              onChange={handleChange}
              className={errors.title ? "error-input" : ""}
            />
            {errors.title && <div className="error">{errors.title}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={errors.category ? "error-input" : ""}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            {errors.category && <div className="error">{errors.category}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="content">Content *</label>
            <textarea
              id="content"
              name="content"
              placeholder="Share your story, ask a question, or provide helpful information..."
              value={formData.content}
              onChange={handleChange}
              rows="8"
              className={errors.content ? "error-input" : ""}
            />
            {errors.content && <div className="error">{errors.content}</div>}
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (optional)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              placeholder="Add tags separated by commas (e.g., career, support, health)"
              value={formData.tags}
              onChange={handleChange}
            />
            <small>Separate multiple tags with commas</small>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="btn secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn primary"
              disabled={loading}
            >
              {loading ? "Creating Post..." : "Create Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
