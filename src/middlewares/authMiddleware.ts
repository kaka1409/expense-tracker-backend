import { Request, Response, NextFunction } from 'express';
import { RestResponse } from '../types/RestResponse';
import { JwtPayload } from 'jsonwebtoken';
import jwt from 'jsonwebtoken';


export const authMiddleware = (req: Request & { userId?: string }, res: Response, next: NextFunction) => {
  const jsonResponse: RestResponse<object> = {
    status: 401,
    message: 'Unauthorized',
    data: {}
  };

  // Check header
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ 
    ...jsonResponse, 
    message: 'Authorization header is missing' 
  });

  // verify accessToken
  const accessToken = header.replace('Bearer ', '');
  try {
    const secret = process.env.JWT_SECRET || 'dev';
    const payload = jwt.verify(accessToken, secret) as JwtPayload;
    req.userId = payload.userId;
    next();
  } catch (err) {
    
    return res.status(401).json({ 
    ...jsonResponse,
    message: 'Error verifying access token', 
    data: { error: err}
  });
  }
};
