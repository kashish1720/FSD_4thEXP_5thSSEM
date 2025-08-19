import express from 'express'; 
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { auth, errorHandler } from './middleware/errorMiddleware.js';
import expenseRoutes from './routes/expenseRoutes.js';

// Configure dotenv
dotenv.config({ path: 'D:/SEM5/sem5_FSD/FSD_4THEXP_BudgetAPI/.env', debug: true });
console.log('🔍 .env loaded:', process.env); 
console.log('🔍 MONGO_URI:', process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use('/expenses', expenseRoutes);
app.use(errorHandler);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch((err) => console.error('❌ DB Error:', err));

// Only start server if not testing
if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
}

// Export app for Supertest
export default app;
