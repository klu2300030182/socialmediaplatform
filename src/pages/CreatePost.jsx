import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Image, MapPin, Users, Smile } from 'lucide-react';
import { motion } from 'framer-motion';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState('');
  const [privacy, setPrivacy] = useState('public');
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, this would send to your backend
    console.log('Post created:', { content, image, location, privacy });
    navigate('/');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-sm"
    >
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900">Create Post</h2>
        <p className="text-gray-600">Share what&apos;s on your mind</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6">
        {/* User Info */}
        <div className="flex items-center space-x-3 mb-6">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-gray-900">{currentUser?.name}</h3>
            <select
              value={privacy}
              onChange={(e) => setPrivacy(e.target.value)}
              className="text-sm text-gray-600 border-none bg-transparent focus:outline-none"
            >
              <option value="public">Public</option>
              <option value="friends">Friends</option>
              <option value="private">Only me</option>
            </select>
          </div>
        </div>

        {/* Content */}
        <div className="mb-6">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's happening?"
            rows="4"
            className="w-full p-4 text-lg border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indus-secondary focus:border-transparent"
            required
          />
        </div>

        {/* Image Preview */}
        {image && (
          <div className="mb-6">
            <div className="relative">
              <img
                src={image}
                alt="Upload preview"
                className="w-full h-64 object-cover rounded-lg"
              />
              <button
                type="button"
                onClick={() => setImage(null)}
                className="absolute top-2 right-2 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-70"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Location */}
        {location && (
          <div className="mb-6 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{location}</span>
              <button
                type="button"
                onClick={() => setLocation('')}
                className="ml-auto text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 text-gray-600 hover:text-indus-primary cursor-pointer">
              <Image className="w-5 h-5" />
              <span className="text-sm">Photo</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
            
            <button
              type="button"
              onClick={() => setLocation(location || 'Mumbai, India')}
              className="flex items-center space-x-2 text-gray-600 hover:text-indus-primary"
            >
              <MapPin className="w-5 h-5" />
              <span className="text-sm">Location</span>
            </button>
            
            <button
              type="button"
              className="flex items-center space-x-2 text-gray-600 hover:text-indus-primary"
            >
              <Users className="w-5 h-5" />
              <span className="text-sm">Tag People</span>
            </button>
            
            <button
              type="button"
              className="flex items-center space-x-2 text-gray-600 hover:text-indus-primary"
            >
              <Smile className="w-5 h-5" />
              <span className="text-sm">Feeling</span>
            </button>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Your post will be visible to your selected audience
          </p>
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-2 text-gray-600 hover:text-gray-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!content.trim()}
              className="px-6 py-2 bg-indus-primary text-white rounded-lg font-medium hover:bg-indus-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Post
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default CreatePost;
