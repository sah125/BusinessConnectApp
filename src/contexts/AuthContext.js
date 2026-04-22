import React, { createContext, useState, useEffect, useContext } from 'react';
import { getCurrentUser, loginUser, registerUser, logoutUser, updateUserProfile } from '../services/localDatabase';
import { ActivityIndicator, View } from 'react-native';

const AuthContext = createContext({});
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const currentUser = await getCurrentUser();
    setUser(currentUser);
    setProfile(currentUser);
    setLoading(false);
  };

  const signUp = async (email, password, fullName, role) => {
    const { user: newUser } = await registerUser(email, password, fullName, role);
    return newUser;
  };
  const signIn = async (email, password) => {
    const { user: loggedInUser } = await loginUser(email, password);
    setUser(loggedInUser);
    setProfile(loggedInUser);
    return loggedInUser;
  };
  const signOut = async () => {
    await logoutUser();
    setUser(null);
    setProfile(null);
  };
  const updateProfile = async (updates) => {
    const updated = await updateUserProfile(user.id, updates);
    setProfile(updated);
    if (user.id === updated.id) setUser(updated);
    return updated;
  };

  const value = { user, profile, loading, signUp, signIn, signOut, updateProfile };
  if (loading) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><ActivityIndicator size="large" color="#6200ee" /></View>;
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};