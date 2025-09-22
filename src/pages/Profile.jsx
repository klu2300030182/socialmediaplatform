import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { faker } from '@faker-js/faker';
import { MapPin, Calendar, Edit, Settings } from 'lucide-react';
import PostCard from '../components/PostCard';
import { motion } from 'framer-motion';

const Profile = () => {
  const { userId } = useParams();
  const { currentUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('posts');

  const isOwnProfile = !userId || userId === currentUser?.id;

  useEffect(() => {
    // Generate profile data
    const profileData = isOwnProfile ? currentUser : {
      id: userId,
      name: faker.person.fullName(),
      email: faker.internet.email(),
      avatar: faker.image.avatar(),
      bio: faker.lorem.sentences(2),
      location: faker.location.city() + ', India',
      joinedDate: faker.date.past(),
      followers: faker.number.int({ min: 50, max: 5000 }),
      following: faker.number.int({ min: 20, max: 1000 }),
      posts: faker.number.int({ min: 5, max: 200 })
    };

    // Generate user's posts
    const userPosts = Array.from({ length: 6 }, () => ({
      id: faker.string.uuid(),
      author: {
        id: profileData.id,
        name: profileData.name,
        avatar: profileData.avatar,
        location: profileData.location
      },
      content: faker.lorem.paragraph(),
      image: Math.random() > 0.4 ? faker.image.urlPicsumPhotos({width: 600, height: 400}) : null,
      timestamp: faker.date.recent(),
      likes: faker.number.int({ min: 0, max: 500 }),
      comments: faker.number.int({ min: 0, max: 50 }),
      liked: Math.random() > 0.7,
      commentsData: []
    }));

    setProfile(profileData);
    setPosts(userPosts);
    setLoading(false);
  }, [userId, currentUser, isOwnProfile]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
          <div className="flex items-center space-x-4">
            <div className="w-24 h-24 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <div className="h-6 bg-gray-300 rounded w-1/3 mb-2"></div>
              <div className="h-4 bg-gray-300 rounded w-1/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-sm overflow-hidden"
      >
        {/* Cover Photo */}
        <div className="h-48 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600"></div>
        
        {/* Profile Info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-6 -mt-16">
            <img
              src={profile?.avatar}
              alt={profile?.name}
              className="w-32 h-32 rounded-full border-4 border-white object-cover mb-4 sm:mb-0"
            />
            
            <div className="flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{profile?.name}</h1>
                  <p className="text-gray-600 mb-2">{profile?.bio}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    {profile?.location && (
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{profile.location}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Joined {formatDate(profile?.joinedDate)}</span>
                    </div>
                  </div>
                </div>
                
                {isOwnProfile && (
                  <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                    <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Edit className="w-4 h-4" />
                      <span>Edit Profile</span>
                    </button>
                    <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                      <Settings className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
              
              {/* Stats */}
              <div className="flex items-center space-x-6 mt-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{profile?.posts}</div>
                  <div className="text-sm text-gray-500">Posts</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{profile?.followers?.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">Followers</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-gray-900">{profile?.following?.toLocaleString()}</div>
                  <div className="text-sm text-gray-500">Following</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Profile Tabs */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {['posts', 'photos', 'about'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab
                    ? 'border-indus-primary text-indus-primary'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'posts' && (
            <div className="space-y-6">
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
          )}
          
          {activeTab === 'photos' && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {posts
                .filter(post => post.image)
                .map((post) => (
                  <div key={post.id} className="aspect-square">
                    <img
                      src={post.image}
                      alt="Photo"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                ))}
            </div>
          )}
          
          {activeTab === 'about' && (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Bio</h3>
                <p className="text-gray-600">{profile?.bio}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
                <p className="text-gray-600">{profile?.location}</p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Joined</h3>
                <p className="text-gray-600">{formatDate(profile?.joinedDate)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
