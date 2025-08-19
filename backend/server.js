import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { auth, errorHandler } from './middleware/errorMiddleware.js';
import expenseRoutes from './routes/expenseRoutes.js';

// Configure dotenv with debug mode and explicit path
dotenv.config({ path: 'D:/SEM5/sem5_FSD/FSD_4THEXP_BudgetAPI/.env', debug: true });
console.log('🔍 .env loaded:', process.env); // Log all environment variables

const app = express();
const PORT = process.env.PORT || 5000;

console.log('🔍 MONGO_URI:', process.env.MONGO_URI); // Check specific variable

app.use(express.json());
app.use('/expenses', expenseRoutes); // Use the router directly
app.use(errorHandler);

mongoose.connect(process.env.MONGO_URI).then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ DB Error:', err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});