import Transaction from '../models/Transaction.js';

const valid = body => {
  const { title, amount, type, category, date } = body;
  if (!title?.trim() || !category?.trim() || !['income', 'expense'].includes(type)) return 'Title, category and a valid transaction type are required.';
  if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) return 'Amount must be a number greater than zero.';
  if (date && Number.isNaN(Date.parse(date))) return 'Enter a valid date.';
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
