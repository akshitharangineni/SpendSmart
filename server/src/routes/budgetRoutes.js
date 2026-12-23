import { Router } from 'express';
import { listBudgets, upsertBudget } from '../controllers/budgetController.js';
const router = Router();
router.route('/').get(listBudgets).post(upsertBudget);
export default router;
