import Budget from '../models/Budget.js';
import Transaction from '../models/Transaction.js';

export async function listBudgets(req, res, next) {
  try {
    const month = Number(req.query.month) || new Date().getMonth() + 1;
    const year = Number(req.query.year) || new Date().getFullYear();
    const budgets = await Budget.find({ user: req.userId, month, year }).sort({ category: 1 });
    const start = new Date(year, month - 1, 1), end = new Date(year, month, 1);
    const spent = await Transaction.aggregate([
      { $match: { user: budgets[0]?.user || (await Budget.findOne({ user: req.userId }).select('user'))?.user, type: 'expense', date: { $gte: start, $lt: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } }
    ]);
    const spentMap = Object.fromEntries(spent.map(x => [x._id, x.total]));
    res.json(budgets.map(b => ({ ...b.toObject(), spent: spentMap[b.category] || 0 })));
  } catch (err) { next(err); }
}

export async function upsertBudget(req, res, next) {
  try {
    const { category, monthlyLimit, month, year } = req.body;
    if (!category?.trim() || !Number.isFinite(Number(monthlyLimit)) || Number(monthlyLimit) <= 0 || !Number.isInteger(Number(month)) || month < 1 || month > 12 || !Number.isInteger(Number(year))) return res.status(400).json({ message: 'Provide a category, positive budget, month and year.' });
    const budget = await Budget.findOneAndUpdate(
      { user: req.userId, category: category.trim(), month: Number(month), year: Number(year) },
      { monthlyLimit: Number(monthlyLimit) }, { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );
    res.status(200).json(budget);
  } catch (err) { next(err); }
}
