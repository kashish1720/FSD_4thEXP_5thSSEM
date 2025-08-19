import Expense from '../models/Expense.js';

export const createExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;
    if (amount <= 0) throw new Error('Amount must be positive');
    const expense = await Expense.create({ title, amount, category });
    res.status(201).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find();
    res.status(200).json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getExpenseById = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.status(200).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;
    if (amount <= 0) throw new Error('Amount must be positive');
    const expense = await Expense.findByIdAndUpdate(
      req.params.id,
      { title, amount, category },
      { new: true, runValidators: true }
    );
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.status(200).json(expense);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// --- Updated getCategories ---
export const getCategories = async (req, res) => {
  try {
    const categories = await Expense.aggregate([
      {
        $group: {
          _id: "$category",            // Group by category
          totalAmount: { $sum: "$amount" } // Sum of amounts
        }
      }
    ]);
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
