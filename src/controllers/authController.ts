import { Request, Response } from 'express';

import { authService } from '../services/authService';
import User from '../models/User.model';
import { RegisterRequest } from '../types/RegisterRequest';
import { LoginRequest } from '../types/LoginRequest';
// import { RestResponse } from '../types/RestResponse';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const register = async (req: Request, res: Response) => {
  const { username, email, password, confirmPassword } = req.body;

  const request: RegisterRequest = {
    username: username.trim() || '',
    email: email.trim() || '',
    password: password.trim() || '',
    confirmPassword: confirmPassword.trim() || ''
  };

  const validationResult = authService.validateRegisterRequest(request, res);
  if (!validationResult) return validationResult;

  // Check for existing account
  const existing = await User.findOne({ email });
  if (existing) 
    return res.status(400).json({
      status: 400,
      message: 'An existing account has been registered with this email',
      data: {}
    });

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashed = await bcrypt.hash(password, salt);

  const user = await User.create({
    username,
    email, 
    password: hashed,
    bio: '',
    avatarUrl: '',
    phone: ''
  });

  const accessToken = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET || 'dev',
    { expiresIn: '7d' }
  );

  return res.status(201).json({
    status: 201,
    message: "User registered successfully",
    data: {
      accessToken: accessToken, 
      user: {
        id: user._id,
        name: user.username,
        email: user.email,
      } 
    }
  });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const request: LoginRequest = { 
    email: email.trim() || '',
    password: password.trim() || ''
  };

  if (!request.email) return res.status(400).json({ 
    status: 400,
    message: 'Email is required',
    data: {}
  });

  if (!request.password) return res.status(400).json({ 
    status: 400,
    message: 'Password is required',
    data: {}
  });

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({
    status: 400,
    message: 'email does not exist',
    data: {}
  });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({
    status: 400,
    message: 'Inccorrect password',
    data: {}
  });

  const accessToken = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET || 'dev',
    { expiresIn: '1d' }
  );

  const refreshToken = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET || 'dev',
    { expiresIn: '7d' }
  );

  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: true,
    sameSite: 'none',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });

  return res.json({ 
    status: 200,
    message: 'Login successful',
    data: {
      accessToken, 
      user: {
        username: user.username,
        email: user.email,
      }
    }
  });
};

export const logout = async (req: Request, res: Response) => {
  res.clearCookie('refreshToken');
  return res.json({ 
    status: 200,
    message: 'Logout successful',
    data: {}
  });
};

export const refresh = async (req: Request, res: Response) => {
  const cookie = req.headers.cookie;
  const refreshToken = cookie?.split('refreshToken=')[1];
  if (!refreshToken) return res.status(401).json({
    status: 401,
    message: 'Refresh token not found, unauthorized',
    data: {}
  });

  jwt.verify(refreshToken, process.env.JWT_SECRET || 'dev',
    (err: Error | null, decoded: any) => {
      if (err) return res.status(401).json({
        status: 401,
        message: 'Error verifying refresh token',
        data: { 
          error: err,
          accessToken: '',
          user: '',
        }
      });

      // New access token
      const accessToken = jwt.sign(
        { userId: decoded.userId },
        process.env.JWT_SECRET || 'dev', 
        { expiresIn: '1d' }
      );

      return res.json({
        status: 200,
        message: 'Refresh token is valid, new access token issued',
        data: {
          accessToken
        }
      });
    }
  );
};

export const me = async (req: Request, res: Response) => {
  const cookie = req.headers.cookie;
  const refreshToken = cookie?.split('refreshToken=')[1];

  if (!refreshToken) return res.status(401).json({
    status: 401,
    message: 'Refresh token not found, unauthorized',
    data: {}
  });

  let payload: any;
  try {
    payload = jwt.verify(refreshToken, process.env.JWT_SECRET!);
  } catch (err) {
    return res.status(401).json({
      status: 401,
      message: 'Error verifying refresh token',
      data: { 
        error: err,
        accessToken: '',
        user: '',
      }
    });
  }

  const accessToken = jwt.sign(
    { userId: payload.userId },
    process.env.JWT_SECRET || 'dev', 
    { expiresIn: '1d' }
  );

  const user = await User.findOne({ _id: payload.userId });
  if (!user) return res.status(404).json({
    status: 404,
    message: 'User not found',
    data: {}
  });


  return res.json({
    status: 200,
    message: 'Current user fetched successfully',
    data: {
      accessToken: accessToken,
      user: {
        username: user?.username,
        email: user?.email,
        avatarUrl: user?.avatarUrl,
        bio: user?.bio,
        phone: user?.phone
      }
    }
  });
};