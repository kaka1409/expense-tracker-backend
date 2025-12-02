import { Router } from 'express';
import { authMiddleware } from '../middlewares/authMiddleware';
import { validateExpenseFormRequest } from '../middlewares/expenseMiddleware';
import { 
    createExpense, listExpenses, deleteExpense,
    updateExpense,
    listAllExpenses
} from '../controllers/ExpenseController';
import upload from "../utils/cloudinaryStorage";

const router = Router();
router.use(authMiddleware);

router.post('/create', 
    upload.single('invoice'),
    validateExpenseFormRequest,
    createExpense
);

/**
 * @openapi
 * /api/v1/expense/:
 *   get:
 *     summary: List expenses with pagination
 *     tags:
 *       - Expense
 *     parameters:
 *       - in: query
 *         name: page
 *         required: false
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         required: false
 *         schema:
 *           type: integer
 *           default: 20
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Expenses retrieved successfully
 */
router.get('/', listExpenses);

/**
 * @openapi
 * /api/v1/expense/all:
 *   get:
 *     summary: List expenses (no pagination)
 *     tags:
 *       - Expense

 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Expenses retrieved successfully
 */
router.get('/all', listAllExpenses);

router.put('/:id',
    upload.single('invoice'),
    validateExpenseFormRequest,
    updateExpense
);

router.delete('/:id', deleteExpense);

export default router;
