import React, { useState } from 'react';
import { FaArrowLeftLong } from 'react-icons/fa6';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
const Post = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: null,
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('image', formData.image);

    try {
      const response = await fetch('http://localhost:8000/api/v1/posts/create', {
        method: 'POST',
        body: data,
      });

      const result = await response.json();
      if (response.ok) {
        toast.success('Post created successfully!');
        navigate("/myspace/profile")
        console.log(result);
      } else {
        toast.error('Failed to create post' + result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      toast.error('Something went wrong!');
    }
  };

  return (
    <div className="min-h-screen text-white flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-gray-800 p-6 rounded-2xl shadow-lg">
        <div className="flex items-center mb-6 gap-4">
          <a href="/myspace/profile">
            <p className="flex items-center gap-2">
              <FaArrowLeftLong />
              Back
            </p>
          </a>
          <h1 className="text-3xl font-bold text-center flex-1">Create Post</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="title" className="block mb-1 text-sm font-medium">
              Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter title"
              className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label htmlFor="img" className="block mb-1 text-sm font-medium">
              Upload Movie Image
            </label>
            <input
              type="file"
              id="img"
              name="image"
              onChange={handleChange}
              className="w-full bg-gray-700 text-white border border-gray-600 rounded-md file:bg-blue-600 file:text-white file:rounded file:px-4 file:py-1 file:border-none"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block mb-1 text-sm font-medium">
              Description
            </label>
            <textarea
              name="description"
              id="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add description"
              rows="4"
              className="w-full px-4 py-2 bg-gray-700 text-white border border-gray-600 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              maxLength={100}
            ></textarea>
            <p className="text-sm text-gray-400 text-right mt-1">
              {formData.description.length}/100 characters
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 transition duration-200 rounded-md text-white font-semibold"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default Post;
