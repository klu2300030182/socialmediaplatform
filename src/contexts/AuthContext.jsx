import React, { createContext, useContext, useState, useEffect } from 'react';
import { faker } from '@faker-js/faker';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for existing session
    const savedUser = localStorage.getItem('indus_user');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Mock login
    const user = {
      id: faker.string.uuid(),
      name: faker.person.fullName(),
      email: email,
      avatar: faker.image.avatar(),
      bio: faker.lorem.sentence(),
      location: faker.location.city() + ', India',
      joinedDate: faker.date.past(),
      followers: faker.number.int({ min: 50, max: 5000 }),
      following: faker.number.int({ min: 20, max: 1000 }),
      posts: faker.number.int({ min: 5, max: 200 })
    };
    
    setCurrentUser(user);
    localStorage.setItem('indus_user', JSON.stringify(user));
    return user;
  };

  const register = (userData) => {
    const user = {
      id: faker.string.uuid(),
      name: userData.name,
      email: userData.email,
      avatar: faker.image.avatar(),
      bio: userData.bio || '',
      location: userData.location || '',
      joinedDate: new Date(),
      followers: 0,
      following: 0,
      posts: 0
    };
    
    setCurrentUser(user);
    localStorage.setItem('indus_user', JSON.stringify(user));
    return user;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('indus_user');
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
