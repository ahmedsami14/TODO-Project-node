const User = require('../models/user.model');
const { generateToken } = require('../../../core/helpers/jwt.helper');

const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Check if user already exists
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    throw new Error('User with this email already exists');
  }

  // Create user (password will be hashed in the model hook)
  const user = await User.create({
    name,
    email,
    password
  });

  // Generate token
  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    },
    token
  };
};

const loginUser = async (credentials) => {
  const { email, password } = credentials;

  // Find user with password (we need to get password for comparison)
  const user = await User.findOne({ where: { email } });

  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Check password
  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }

  // Generate token
  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email
    },
    token
  };
};

module.exports = {
  registerUser,
  loginUser
};
