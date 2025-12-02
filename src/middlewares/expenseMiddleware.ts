import { Request, Response, NextFunction } from 'express';
import { isRequired } from '../utils/validation';

export const validateExpenseFormRequest = (req: Request & { userId?: string }, res: Response, next: NextFunction) => {
    const expenseData = JSON.parse(req.body?.expense);
    
    req.body =  {
        userId: req.userId || '',
        date: expenseData.date || new Date().toISOString(),
        subject: expenseData.subject?.trim() || '',
        description: expenseData.description?.trim() || '',
        categoryId: expenseData.category?.id || '',
        category: expenseData.category?.name || '',
        amount: expenseData.amount || 0.00,
        invoiceUrl: req.file?.path || '',
        icon: expenseData.icon?.trim() || '',
    } 

    const unRequiredFields = ['description', 'invoiceUrl', 'icon', 'categoryId'];

    // Validation
    for (const [key, value] of Object.entries(req.body)) {
        if (!isRequired(value as string) && !unRequiredFields.includes(key)) {
            return res.status(400).json({
                status: 400,
                message: `Request invalid, ${key} is missing`,
                data: {}
            });
        }
    }

    next();
}