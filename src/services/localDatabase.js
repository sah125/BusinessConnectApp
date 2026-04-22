import AsyncStorage from '@react-native-async-storage/async-storage';

// Sample data
const SAMPLE_BUSINESSES = [
  {
    id: '1',
    name: 'Pizza Paradise',
    description: 'Best Italian pizza in town, made with fresh ingredients.',
    category: 'Restaurants',
    address: '123 Main St, City',
    phone: '+1234567890',
    email: 'contact@pizzaparadise.com',
    logo_url: null,
    cover_image_url: null,
    rating_avg: 4.5,
    total_reviews: 128,
    is_active: true,
    owner_id: 'owner1',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Tech Solutions',
    description: 'Professional IT services and computer repairs.',
    category: 'Services',
    address: '456 Tech Ave, City',
    phone: '+1234567891',
    email: 'info@techsolutions.com',
    logo_url: null,
    rating_avg: 4.8,
    total_reviews: 95,
    is_active: true,
    owner_id: 'owner2',
    created_at: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Fashion Hub',
    description: 'Latest trends in clothing and accessories.',
    category: 'Retail',
    address: '789 Fashion Blvd, City',
    phone: '+1234567892',
    email: 'hello@fashionhub.com',
    logo_url: null,
    rating_avg: 4.2,
    total_reviews: 210,
    is_active: true,
    owner_id: 'owner3',
    created_at: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Healthy Life Gym',
    description: 'State-of-the-art fitness center with personal trainers.',
    category: 'Health',
    address: '321 Fitness Rd, City',
    phone: '+1234567893',
    email: 'info@healthylifegym.com',
    logo_url: null,
    rating_avg: 4.7,
    total_reviews: 156,
    is_active: true,
    owner_id: 'owner4',
    created_at: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Code Academy',
    description: 'Learn programming and web development.',
    category: 'Education',
    address: '555 Learning Ln, City',
    phone: '+1234567894',
    email: 'admissions@codeacademy.com',
    logo_url: null,
    rating_avg: 4.9,
    total_reviews: 312,
    is_active: true,
    owner_id: 'owner5',
    created_at: new Date().toISOString(),
  },
];

const SAMPLE_PRODUCTS = {
  '1': [
    { id: 'p1', business_id: '1', name: 'Margherita Pizza', description: 'Classic tomato and mozzarella', price: 12.99, category: 'Food', is_available: true },
    { id: 'p2', business_id: '1', name: 'Pepperoni Pizza', description: 'Spicy pepperoni', price: 14.99, category: 'Food', is_available: true },
  ],
  '2': [
    { id: 'p3', business_id: '2', name: 'PC Repair', description: 'Hardware diagnostics and repair', price: 49.99, category: 'Service', is_available: true },
    { id: 'p4', business_id: '2', name: 'Virus Removal', description: 'Malware and virus cleanup', price: 39.99, category: 'Service', is_available: true },
  ],
  '3': [
    { id: 'p5', business_id: '3', name: 'Denim Jacket', description: 'Classic blue denim', price: 59.99, category: 'Clothing', is_available: true },
  ],
  '4': [
    { id: 'p6', business_id: '4', name: 'Monthly Membership', description: 'Unlimited gym access', price: 49.99, category: 'Membership', is_available: true },
  ],
  '5': [
    { id: 'p7', business_id: '5', name: 'Web Dev Course', description: 'Full-stack web development', price: 299.99, category: 'Course', is_available: true },
  ],
};

const SAMPLE_REVIEWS = {
  '1': [
    { id: 'r1', business_id: '1', user_id: 'user1', rating: 5, comment: 'Best pizza ever!', created_at: new Date().toISOString() },
    { id: 'r2', business_id: '1', user_id: 'user2', rating: 4, comment: 'Great service', created_at: new Date().toISOString() },
  ],
  '2': [
    { id: 'r3', business_id: '2', user_id: 'user1', rating: 5, comment: 'Fixed my laptop quickly', created_at: new Date().toISOString() },
  ],
};

// Keys for AsyncStorage
const STORAGE_KEYS = {
  USERS: '@BusinessConnect:users',
  CURRENT_USER: '@BusinessConnect:currentUser',
  USER_INTERESTS: '@BusinessConnect:userInterests',
};

// Initialize sample users if none exist
const initSampleUsers = async () => {
  const existing = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
  if (!existing) {
    const sampleUsers = [
      {
        id: 'customer1',
        email: 'customer@example.com',
        password: 'password123',
        full_name: 'John Customer',
        role: 'customer',
        avatar_url: null,
        created_at: new Date().toISOString(),
      },
      {
        id: 'owner1',
        email: 'owner@example.com',
        password: 'password123',
        full_name: 'Nkunzi Owner',   // <-- UPDATED NAME
        role: 'business_owner',
        avatar_url: null,
        created_at: new Date().toISOString(),
        business_id: '1',
      },
    ];
    await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(sampleUsers));
  }
};

// Initialize sample interests
const initSampleInterests = async () => {
  const existing = await AsyncStorage.getItem(STORAGE_KEYS.USER_INTERESTS);
  if (!existing) {
    const sampleInterests = [
      { id: 'i1', user_id: 'customer1', category: 'Restaurants', business_id: '1', interaction_type: 'view', created_at: new Date().toISOString() },
      { id: 'i2', user_id: 'customer1', category: 'Services', business_id: '2', interaction_type: 'search', created_at: new Date().toISOString() },
    ];
    await AsyncStorage.setItem(STORAGE_KEYS.USER_INTERESTS, JSON.stringify(sampleInterests));
  }
};

// Call init on module load
initSampleUsers();
initSampleInterests();

// User functions
export const registerUser = async (email, password, fullName, role) => {
  const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
  const users = usersJson ? JSON.parse(usersJson) : [];
  
  if (users.find(u => u.email === email)) {
    throw new Error('Email already exists');
  }
  
  const newUser = {
    id: Date.now().toString(),
    email,
    password,
    full_name: fullName,
    role,
    avatar_url: null,
    created_at: new Date().toISOString(),
  };
  
  users.push(newUser);
  await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  return { user: newUser };
};

export const loginUser = async (email, password) => {
  const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
  const users = usersJson ? JSON.parse(usersJson) : [];
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Invalid email or password');
  }
  await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  return { user };
};

export const getCurrentUser = async () => {
  const userJson = await AsyncStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return userJson ? JSON.parse(userJson) : null;
};

export const logoutUser = async () => {
  await AsyncStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

export const updateUserProfile = async (userId, updates) => {
  const usersJson = await AsyncStorage.getItem(STORAGE_KEYS.USERS);
  const users = JSON.parse(usersJson);
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    await AsyncStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    const current = await getCurrentUser();
    if (current && current.id === userId) {
      await AsyncStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(users[index]));
    }
    return users[index];
  }
  throw new Error('User not found');
};

// Business functions
export const getAllBusinesses = async () => {
  return [...SAMPLE_BUSINESSES];
};

export const getBusinessById = async (id) => {
  return SAMPLE_BUSINESSES.find(b => b.id === id);
};

export const getBusinessesByOwner = async (ownerId) => {
  return SAMPLE_BUSINESSES.filter(b => b.owner_id === ownerId);
};

export const getBusinessesByCategory = async (category) => {
  return SAMPLE_BUSINESSES.filter(b => b.category === category && b.is_active);
};

export const searchBusinesses = async (query) => {
  const lowerQuery = query.toLowerCase();
  return SAMPLE_BUSINESSES.filter(b => 
    b.name.toLowerCase().includes(lowerQuery) ||
    b.description.toLowerCase().includes(lowerQuery) ||
    b.category.toLowerCase().includes(lowerQuery)
  );
};

// Product functions
export const getProductsByBusiness = async (businessId) => {
  return SAMPLE_PRODUCTS[businessId] || [];
};

export const addProduct = async (businessId, product) => {
  if (!SAMPLE_PRODUCTS[businessId]) SAMPLE_PRODUCTS[businessId] = [];
  const newProduct = { ...product, id: Date.now().toString(), business_id: businessId };
  SAMPLE_PRODUCTS[businessId].push(newProduct);
  return newProduct;
};

export const updateProduct = async (businessId, productId, updates) => {
  const products = SAMPLE_PRODUCTS[businessId];
  if (products) {
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
      products[index] = { ...products[index], ...updates };
      return products[index];
    }
  }
  throw new Error('Product not found');
};

export const deleteProduct = async (businessId, productId) => {
  const products = SAMPLE_PRODUCTS[businessId];
  if (products) {
    const index = products.findIndex(p => p.id === productId);
    if (index !== -1) {
      products.splice(index, 1);
      return true;
    }
  }
  return false;
};

// Review functions
export const getReviewsByBusiness = async (businessId) => {
  return SAMPLE_REVIEWS[businessId] || [];
};

export const addReview = async (businessId, userId, rating, comment) => {
  const newReview = {
    id: Date.now().toString(),
    business_id: businessId,
    user_id: userId,
    rating,
    comment,
    created_at: new Date().toISOString(),
  };
  if (!SAMPLE_REVIEWS[businessId]) SAMPLE_REVIEWS[businessId] = [];
  SAMPLE_REVIEWS[businessId].push(newReview);
  
  // Update business rating average
  const business = SAMPLE_BUSINESSES.find(b => b.id === businessId);
  if (business) {
    const allReviews = SAMPLE_REVIEWS[businessId];
    const totalRating = allReviews.reduce((sum, r) => sum + r.rating, 0);
    business.rating_avg = totalRating / allReviews.length;
    business.total_reviews = allReviews.length;
  }
  return newReview;
};

// User interests (for AI recommendations)
export const logUserInteraction = async (userId, businessId, category, interactionType) => {
  const interestsJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_INTERESTS);
  const interests = interestsJson ? JSON.parse(interestsJson) : [];
  const newInteraction = {
    id: Date.now().toString(),
    user_id: userId,
    business_id: businessId,
    category,
    interaction_type: interactionType,
    created_at: new Date().toISOString(),
  };
  interests.push(newInteraction);
  await AsyncStorage.setItem(STORAGE_KEYS.USER_INTERESTS, JSON.stringify(interests));
};

export const getUserInterests = async (userId) => {
  const interestsJson = await AsyncStorage.getItem(STORAGE_KEYS.USER_INTERESTS);
  const interests = interestsJson ? JSON.parse(interestsJson) : [];
  return interests.filter(i => i.user_id === userId);
};