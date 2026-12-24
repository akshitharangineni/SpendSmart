import Transaction from '../models/Transaction.js';

const valid = body => {
  const { title, amount, type, category, date } = body;
  if (!title?.trim()) return 'Title is required.';
  if (!category?.trim()) return 'Category is required.';
  if (category.length > 40) return 'Category must not exceed 40 characters.';
  if (!['income', 'expense'].includes(type)) return 'Transaction type must be income or expense.';
  const amountNum = Number(amount);
  if (!Number.isFinite(amountNum) || amountNum <= 0) return 'Amount must be a number greater than zero.';
  if (amountNum !== Math.round(amountNum * 100) / 100) return 'Amount must have at most two decimal places.';
  body.amount = amountNum;
  if (date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return 'Date must be YYYY-MM-DD.';
    const [yStr, mStr, dStr] = date.split('-');
    const y = Number(yStr);
    const m = Number(mStr);
    const d = Number(dStr);
    if (m < 1 || m > 12) return 'Enter a valid date.';
    const isLeapYear = y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
    const monthDays = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (d < 1 || d > monthDays[m - 1]) return 'Enter a valid date.';
  }
  return null;
};

export async function listTransactions(req, res, next) {
  try {
    const { type, category, from, to, search } = req.query;
    const filter = { user: req.userId };
    if (['income', 'expense'].includes(type)) filter.type = type;
    if (category) filter.category = category;
    if (from || to) { filter.date = {}; if (from) filter.date.$gte = new Date(from); if (to) filter.date.$lte = new Date(`${to}T23:59:59.999`); }
    if (search) filter.title = { $regex: search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
    const transactions = await Transaction.find(filter).sort({ date: -1, createdAt: -1 }).limit(500);
    res.json(transactions);
  } catch (err) { next(err); }
}

export async function createTransaction(req, res, next) {
  try {
    const problem = valid(req.body); if (problem) return res.status(400).json({ message: problem });
    const transaction = await Transaction.create({ ...req.body, amount: Number(req.body.amount), user: req.userId });
    res.status(201).json(transaction);
  } catch (err) { next(err); }
}

export async function updateTransaction(req, res, next) {
  try {
    const problem = valid(req.body); if (problem) return res.status(400).json({ message: problem });
    const transaction = await Transaction.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { ...req.body, amount: Number(req.body.amount) }, { new: true, runValidators: true });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found.' });
    res.json(transaction);
  } catch (err) { next(err); }
}

export async function deleteTransaction(req, res, next) {
  try {
    const transaction = await Transaction.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found.' });
    res.json({ message: 'Transaction deleted successfully.' });
  } catch (err) { next(err); }
}
