import { Router } from 'express';
import { authMiddleware } from '../middlewares/authMiddleware';
import { 
    createCategory, listCategories, searchCategories, updateCategory, deleteCategory 
} from '../controllers/categoryController';

const router = Router();
router.use(authMiddleware);

/**
 * @openapi
 * /api/v1/category/:
 *   get:
 *     summary: List all categories
 *     tags:
 *       - Category
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 */
router.get('/', listCategories);

router.get('/search', searchCategories);

/**
 * @openapi
 * /api/v1/category/create:
 *   post:
 *     summary: Create new category
 *     tags:
 *       - Category
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: New category created successfully
 */
router.post('/create', createCategory);

/**
 * @openapi
 * /api/v1/category/update/{id}:
 *   put:
 *     summary: Update existing category
 *     tags:
 *       - Category
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Category updated successfully
 */
router.put('/update/:id', updateCategory);

/**
 * @openapi
 * /api/v1/category/delete/{id}:
 *   delete:
 *     summary: Delete existing category
 *     tags:
 *       - Category
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     requestBody:
 *       required: false
 *     responses:
 *       200:
 *         description: Category deleted successfully
 */
router.delete('/delete/:id', deleteCategory);

export default router;
