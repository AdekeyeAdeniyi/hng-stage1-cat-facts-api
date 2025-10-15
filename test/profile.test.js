import request from "supertest";
import app from "../app.js";

describe("GET /me - Profile Endpoint", () => {
  test("should return 200 OK status", async () => {
    const response = await request(app).get("/me");
    expect(response.status).toBe(200);
  });

  test("should return JSON content type", async () => {
    const response = await request(app).get("/me");
    expect(response.headers["content-type"]).toMatch(/application\/json/);
  });

  test("should have correct response structure", async () => {
    const response = await request(app).get("/me");

    expect(response.body).toHaveProperty("status");
    expect(response.body).toHaveProperty("user");
    expect(response.body).toHaveProperty("timestamp");
    expect(response.body).toHaveProperty("fact");
  });

  test('status field should be "success"', async () => {
    const response = await request(app).get("/me");
    expect(response.body.status).toBe("success");
  });

  test("user object should contain all required fields", async () => {
    const response = await request(app).get("/me");

    expect(response.body.user).toHaveProperty("email");
    expect(response.body.user).toHaveProperty("name");
    expect(response.body.user).toHaveProperty("stack");

    expect(typeof response.body.user.email).toBe("string");
    expect(typeof response.body.user.name).toBe("string");
    expect(typeof response.body.user.stack).toBe("string");
    expect(response.body.user.email).not.toBe("");
    expect(response.body.user.name).not.toBe("");
    expect(response.body.user.stack).not.toBe("");
  });

  test("timestamp should be dynamic (different on each request)", async () => {
    const response1 = await request(app).get("/me");

    await new Promise((resolve) => setTimeout(resolve, 10));

    const response2 = await request(app).get("/me");

    expect(response1.body.timestamp).not.toBe(response2.body.timestamp);
  });

  test("fact field should contain a cat fact string", async () => {
    const response = await request(app).get("/me");

    expect(typeof response.body.fact).toBe("string");
    expect(response.body.fact.length).toBeGreaterThan(0);
  });

  test("should fetch different cat facts on consecutive requests", async () => {
    const response1 = await request(app).get("/me");
    const response2 = await request(app).get("/me");
    const response3 = await request(app).get("/me");

    const allSame = response1.body.fact === response2.body.fact && response2.body.fact === response3.body.fact;

    expect(allSame).toBe(false);
  }, 10000);
});

describe("GET /health - Health Check Endpoint", () => {
  test("should return 200 OK status", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
  });

  test("should return healthy status", async () => {
    const response = await request(app).get("/health");
    expect(response.body.status).toBe("healthy");
  });
});

describe("404 - Non-existent Endpoints", () => {
  test("should return 404 for unknown endpoints", async () => {
    const response = await request(app).get("/nonexistent");
    expect(response.status).toBe(404);
  });

  test("should return error message for 404", async () => {
    const response = await request(app).get("/unknown");
    expect(response.body.status).toBe("error");
    expect(response.body.message).toBe("Endpoint not found");
  });
});
