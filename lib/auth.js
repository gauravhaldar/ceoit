import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import clientPromise from '../lib/mongodb';

const JWT_SECRET = process.env.JWT_SECRET || 'ceoit_super_secure_jwt_secret_key_2024_change_in_production';

export async function createUser(userData) {
  try {
    const client = await clientPromise;
    const db = client.db('ceoit'); // Ensure database name is 'ceoit'

    const existingUser = await db.collection('users').findOne({ email: userData.email });
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const user = {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      company: userData.company,
      password: hashedPassword,
      createdAt: new Date(),
    };

    const result = await db.collection('users').insertOne(user);
    const createdUser = { _id: result.insertedId, ...user };
    delete createdUser.password; // Don't return password

    return createdUser;
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
}

export async function authenticateUser(email, password) {
  try {
    const client = await clientPromise;
    const db = client.db('ceoit'); // Ensure database name is 'ceoit'

    const user = await db.collection('users').findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid credentials');
    }

    delete user.password; // Don't return password
    return user;
  } catch (error) {
    console.error('Error authenticating user:', error);
    throw error;
  }
}

export function generateToken(user) {
  return jwt.sign(
    { userId: user._id, email: user.email, company: user.company },
    JWT_SECRET,
    { expiresIn: '7d' } // Token expires in 7 days
  );
}

export function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid or expired token');
  }
}
