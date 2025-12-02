import { Request, Response } from 'express';
import { expenseService } from '../services/expenseService';
import { cloudinary } from '../config/cloudinary';
import { categoryService } from '../services/categoryService';

export const createExpense = async (req: Request & { userId?: string }, res: Response) => {

  if (req.body.categoryId.trim() === '') {
    const category = await categoryService.createCategory(req.body.category);
    req.body.categoryId = category?._id || ''
    console.log(req.body)
  }

  const result = await expenseService.createExpense(req.body);

  return res.status(201).json({
      status: 201,
      message: 'New expense created successfully',
      data: {
        expense: result
      }
  });
}

export const uploadInvoice = async (req: Request & { userId?: string }, res: Response) => {
  try {
    const file = req.file;

    if (!file) return res.status(400).json({ 
      status: 400,
      message: "No file uploaded",
      data: {}
    });

    // Upload lên cloudinary
    const result = await cloudinary.uploader.upload_stream(
      { folder: "uploads/invoices" },
      (err, result) => {
        if (err) return res.status(500).json({
          status: 500,
          message: "Error uploading file",
          data: { error: err }
        });

        return res.json({ 
          status: 200,
          message: "File uploaded successfully",
          data: { url: result?.secure_url }
        });
      }
    );

    result.end(file.buffer);
  } catch (err) {
    res.status(500).json({
      status: 500,
      message: "Error uploading file",
      data: { error: err }
    });
  }
}

export const listExpenses = async (req: Request & { userId?: string }, res: Response) => {

  // Query
  const limit = (req.query?.limit || 20) as number;
  const page = (req.query?.page || 1) as number;
  const result = await expenseService.listExpenses(req.userId!, page, limit);
  
  // Get query result
  const {expenses, totalExpenses, totalPages} = result || { 
    expenses: [], totalExpenses: 0, totalPages: 0 
  };

  return res.status(200).json({
      status: 200,
      message: 'Expenses retrieved successfully',
      data: {
        expenses: expenses,
        page: page,
        limit: limit,
        totalPages: totalPages,
        totalExpenses: totalExpenses
      }
  });
}

export const listAllExpenses = async (req: Request & { userId?: string }, res: Response) => {
  const expensesRetrieved = await expenseService.listAllExpenses(req.userId!);
  return res.json({
    status: 200,
    message: 'Expenses fetched successfully',
    data: {
      expenses: expensesRetrieved
    }
  });
}

export const updateExpense = async (req: Request & { userId?: string }, res: Response) => {
  const { id } = req.params;
  const updatedExpense = await expenseService.updateExpense(id, req.body);
  return res.status(200).json({
      status: 200,
      message: 'Expense updated successfully',
      data: {
        expense: updatedExpense
      }
  });
}

export const deleteExpense = async (req: Request & { userId?: string }, res: Response) => {
  const { id } = req.params;
  await expenseService.deleteExpense(id);
  return res.json({
      status: 200,
      message: 'Expense deleted successfully',
      data: {}
  });
}

