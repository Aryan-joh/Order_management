const request = require("supertest");
const mongoose = require("mongoose");
const app = require("../app");
const Order = require("../models/Order");

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

afterAll(async () => {
  await Order.deleteMany();
  await mongoose.connection.close();
});

test("Create order successfully", async () => {
  const res = await request(app).post("/api/orders").send({
    items: [{ menuId: new mongoose.Types.ObjectId(), quantity: 1 }],
    customer: {
      name: "Aryan",
      address: "Delhi",
      phone: "9999999999"
    }
  });

  expect(res.statusCode).toBe(201);
  expect(res.body.status).toBe("Order Received");
});
