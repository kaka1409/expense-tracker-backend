import { Schema, model } from 'mongoose';

const UserSchema = new Schema({
  username: { 
    type: String,
    required: true
  },
  
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true 
  },

  password: {
    type: String,
    required: true 
  },

  avatarUrl: { type: String },
  bio: { type: String },
  phone: { type: String }

}, { timestamps: true });

export default model('User', UserSchema);
