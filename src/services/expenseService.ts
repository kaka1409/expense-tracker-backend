import { listExpenses, uploadInvoice } from '../controllers/ExpenseController';
import Expense from '../models/Expense.model';
import {formatDateToYYYYMMDD} from '../utils/date';

export const expenseService = {
    createExpense: async (expenseData: object) => {
        try {
            const expense = await Expense.create(expenseData);
            return expense;
        } catch (error) {
            console.error('Error creating expense:', error);
        }
    },

    uploadInvoice: async (expenseId: string, file: Express.Multer.File) => {
        try {
            const invoiceUrl = file.path; // Assuming 'path' contains the URL after upload
            const expense = await Expense.findByIdAndUpdate(expenseId, { invoiceUrl }, { new: true });
            return expense;
        } catch (error) {
            console.error('Error uploading invoice:', error);
        }
    },

    listExpenses: async (userId: string, page: number, limit: number) => {
        try {
            const skip = (page - 1) * limit;

            const expensesRetrieved = await Expense.find({ userId })
              .populate({
                path: 'categoryId',
                select: 'name',
              })
              .skip(skip)
              .sort({ date: -1 })
              .limit(limit)
              .exec();
            const totalExpenses = await Expense.countDocuments({ userId });

            const expenses = expensesRetrieved.map((expense: any) => {
              return {
                  id: expense._id,
                  date: formatDateToYYYYMMDD(expense.date.toString(), true),
                  amount: expense.amount,
                  subject: expense.subject,
                  description: expense.description,
                  category: {
                    id: expense.categoryId ? expense.categoryId._id : null,
                    name: expense.categoryId ? (expense.categoryId as any).name : 'Uncategorized'
                  },
                  attatchment: {
                    isAdded: expense.invoiceUrl ? true : false,
                    text: expense.invoiceUrl ? 'View invoice' : 'No invoice',
                    url: expense.invoiceUrl ? expense.invoiceUrl : '',
                  },
                  icon: expense.icon
              }
            })
            return {  
              expenses,
              page,
              limit,
              totalPages: Math.ceil(totalExpenses / limit),
              totalExpenses: totalExpenses
            };
        } catch (error) {
            console.error('Error listing expenses:', error);
        }
    },

    listAllExpenses: async (userId: string) => {
        try {
            const expensesRetrieved = await Expense.find({ userId })
                .populate({
                    path: 'categoryId',
                    select: 'name',
                })
                .sort({ date: -1 })
                .exec()
    
            const expenses = expensesRetrieved.map((expense: any) => {
              return {
                  id: expense._id,
                  date: formatDateToYYYYMMDD(expense.date.toString(), true),
                  amount: expense.amount,
                  subject: expense.subject,
                  description: expense.description,
                  category: {
                    id: expense.categoryId ? expense.categoryId._id : null,
                    name: expense.categoryId ? (expense.categoryId as any).name : 'Uncategorized'
                  },
                  attatchment: {
                    isAdded: expense.invoiceUrl ? true : false,
                    text: expense.invoiceUrl ? 'View invoice' : 'No invoice',
                    url: expense.invoiceUrl ? expense.invoiceUrl : '',
                  },
                  icon: expense.icon
              }
            })
                
            return expenses
        } catch (error) {
            console.error('Error listing all expenses:', error);
        }
    },

    updateExpense: async (expenseId: string, expenseData: object) => {
        try {
            const expense = await Expense.findByIdAndUpdate(expenseId, expenseData, { new: true });
            if (!expense) return null;
            return {
                id: expense._id,
                date: formatDateToYYYYMMDD(expense.date.toString(), true),
                amount: expense.amount,
                subject: expense.subject,
                description: expense.description,
                category: {
                  id: expense.categoryId ? expense.categoryId._id : null,
                  name: expense.categoryId ? (expense.categoryId as any).name : 'Uncategorized'
                },
                attatchment: {
                  isAdded: expense.invoiceUrl ? true : false,
                  text: expense.invoiceUrl ? 'View invoice' : 'No invoice',
                  url: expense.invoiceUrl ? expense.invoiceUrl : '',
                },
                icon: expense.icon
            }
        } catch (error) {
            console.error('Error updating expense:', error);
        }
    },

    deleteExpense: async (expenseId: string) => {
        try {
            await Expense.findByIdAndDelete(expenseId);
            return;
        } catch (error) {
            console.error('Error deleting expense:', error);
        }
    },
};