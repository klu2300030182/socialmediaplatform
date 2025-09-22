import React, { useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';
import PostCard from '../components/PostCard';
import { motion } from 'framer-motion';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate mock posts
    const generatePosts = () => {
      const mockPosts = Array.from({ length: 10 }, () => ({
        id: faker.string.uuid(),
        author: {
          id: faker.string.uuid(),
          name: faker.person.fullName(),
          avatar: faker.image.avatar(),
          location: faker.location.city() + ', India'
        },
        content: faker.lorem.paragraph(),
        image: Math.random() > 0.5 ? faker.image.urlPicsumPhotos({width: 600, height: 400}) : null,
        timestamp: faker.date.recent(),
        likes: faker.number.int({ min: 0, max: 500 }),
        comments: faker.number.int({ min: 0, max: 50 }),
        liked: Math.random() > 0.7,
        commentsData: Array.from({ length: faker.number.int({ min: 0, max: 5 }) }, () => ({
          id: faker.string.uuid(),
          author: {
            name: faker.person.fullName(),
            avatar: faker.image.avatar()
          },
          content: faker.lorem.sentence(),
          timestamp: faker.date.recent()
        }))
      }));
      setPosts(mockPosts);
      setLoading(false);
    };

    setTimeout(generatePosts, 1000);
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-300 rounded w-1/4 mb-2"></div>
                <div className="h-3 bg-gray-300 rounded w-1/6"></div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-4 bg-gray-300 rounded"></div>
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-sm p-6"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to your Feed</h2>
        <p className="text-gray-600">Stay connected with people across India</p>
      </motion.div>

      {posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <PostCard post={post} />
        </motion.div>
      ))}
    </div>
  );
};

export default Feed;
