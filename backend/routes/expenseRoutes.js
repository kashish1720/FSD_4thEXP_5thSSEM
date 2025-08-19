import express from 'express';
import { auth } from '../middleware/errorMiddleware.js';
import { 
  createExpense, 
  getExpenses, 
  getExpenseById, 
  updateExpense, 
  deleteExpense, 
  getCategories    // <- new controller
} from '../controllers/expenseController.js';

const router = express.Router();

// --- Categories route must come BEFORE /:id ---
router.get('/categories', auth, getCategories);

// CRUD routes
router.post('/', auth, createExpense);
router.get('/', auth, getExpenses);
router.get('/:id', auth, getExpenseById);
router.put('/:id', auth, updateExpense);
router.delete('/:id', auth, deleteExpense);

export default router;
