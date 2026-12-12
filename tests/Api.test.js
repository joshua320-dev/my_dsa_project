const request = require("supertest");
const app = require("../src/server");

describe("API Tests", () => {
  test("GET /health returns healthy status", async () => {
    const response = await request(app)
      .get("/health");

    expect(response.status).toBe(200);

    expect(response.body).toEqual({
      status: "healthy",
    });
  });

  test("POST /events creates an event", async () => {
    const response = await request(app)
      .post("/events")
      .send({
        name: "Tech Conference",
        city: "Lagos",
        price: 5000,
      });

    expect(response.status).toBe(201);

    expect(response.body.name)
      .toBe("Tech Conference");
  });
});
const jwt = require("jsonwebtoken");

test(
  "rejects wrong role",
  async () => {

    const token =
      jwt.sign(
        {
          id: 1,
          role: "ATTENDEE"
        },
        "secret-key"
      );

    const response =
      await request(app)
        .get("/organizer")
        .set(
          "Authorization",
          `Bearer ${token}`
        );

    expect(response.status)
      .toBe(403);
  }
);
test(
  "rejects bad token",
  async () => {

    const response =
      await request(app)
        .get("/profile")
        .set(
          "Authorization",
          "Bearer fake"
        );

    expect(response.status)
      .toBe(401);
  }
);
test(
  "login succeeds",
  async () => {

    const response =
      await request(app)
        .post("/auth/login")
        .send({
          email:
            "organizer@test.com",
          password:
            "123456"
        });

    expect(
      response.body.token
    ).toBeDefined();
  }
);