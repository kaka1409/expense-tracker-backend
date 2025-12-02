import { Schema, model } from 'mongoose';

const ExpenseSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User', required: true 
  },

  date: {
    type: Date,
    required: true 
  },

  subject: { 
    type: String,
    required: true 
  },

  description: { 
    type: String 
  },

  categoryId: {
    type: Schema.Types.ObjectId,
    ref: 'Category' 
  },

  amount: { 
    type: Number,
    required: true 
  },
  
  invoiceUrl: { type: String },
  icon: { type: String },

  // currency: {
  //   type: String,
  //   default: 'VND' 
  // },

  // type: {
  //   type: String,
  //   enum: ['income','expense'],
  //   required: true
  // },
  
}, { timestamps: true });

export default model('Expense', ExpenseSchema);
