// tests/expense.test.js
import request from 'supertest';
import mongoose from 'mongoose';
import app from '../server.js'; // make sure server.js exports your Express app
import Expense from '../models/Expense.js';

const API_KEY = 'thisismetrying8';

beforeAll(async () => {
  const url = process.env.MONGO_URI || 'mongodb://127.0.0.1/budget-api-test';
  await mongoose.connect(url, { useNewUrlParser: true, useUnifiedTopology: true });
});

afterAll(async () => {
  await mongoose.connection.close();
});

beforeEach(async () => {
  await Expense.deleteMany({});
});

describe('Expense API', () => {
  it('should create a new expense', async () => {
    const res = await request(app)
      .post('/expenses')
      .set('x-api-key', API_KEY)
      .send({ title: 'Lunch', amount: 150, category: 'Food' });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Lunch');
    expect(res.body.amount).toBe(150);
    expect(res.body.category).toBe('Food');
  });

  it('should get all expenses', async () => {
    await Expense.create({ title: 'Lunch', amount: 150, category: 'Food' });

    const res = await request(app)
      .get('/expenses')
      .set('x-api-key', API_KEY);

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
    expect(res.body[0].title).toBe('Lunch');
  });

  it('should get a single expense by id', async () => {
    const expense = await Expense.create({ title: 'Lunch', amount: 150, category: 'Food' });

    const res = await request(app)
      .get(`/expenses/${expense._id}`)
      .set('x-api-key', API_KEY);

    expect(res.statusCode).toBe(200);
    expect(res.body._id).toBe(expense._id.toString());
  });

  it('should update an expense', async () => {
    const expense = await Expense.create({ title: 'Lunch', amount: 150, category: 'Food' });

    const res = await request(app)
      .put(`/expenses/${expense._id}`)
      .set('x-api-key', API_KEY)
      .send({ title: 'Dinner', amount: 200, category: 'Food' });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Dinner');
    expect(res.body.amount).toBe(200);
  });

  it('should delete an expense', async () => {
    const expense = await Expense.create({ title: 'Lunch', amount: 150, category: 'Food' });

    const res = await request(app)
      .delete(`/expenses/${expense._id}`)
      .set('x-api-key', API_KEY);

    expect(res.statusCode).toBe(204);

    const check = await Expense.findById(expense._id);
    expect(check).toBeNull();
  });

  it('should get distinct categories', async () => {
    await Expense.create({ title: 'Lunch', amount: 150, category: 'Food' });
    await Expense.create({ title: 'Bus', amount: 50, category: 'Transport' });

    const res = await request(app)
      .get('/expenses/categories')
      .set('x-api-key', API_KEY);

    expect(res.statusCode).toBe(200);

    // Map response objects to their _id (category) values
    const categories = res.body.map(c => c._id);
    expect(categories).toEqual(expect.arrayContaining(['Food', 'Transport']));
  });
});
