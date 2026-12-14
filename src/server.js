const express = require("express");
const path = require("path");

const helmet = require("helmet");
const { rateLimit } =
require(
  "express-rate-limit"
);

const eventRoutes = require("./routes/events");
const bookingRoutes = require("./routes/bookings");
const authRoutes = require("./routes/auth");

const authenticate = require("./middleware/auth");
const authorize = require("./middleware/roles");

const app = express();

/*
  SECURITY
*/
app.use(helmet());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  })
);

/*
  MIDDLEWARE
*/
app.use(express.json());

app.use(
  express.static(
    path.join(__dirname, "../public")
  )
);

/*
  ROUTES
*/
app.use("/events", eventRoutes);
app.use("/bookings", bookingRoutes);
app.use("/auth", authRoutes);

/*
  HEALTH CHECK
*/
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
  });
});

/*
  PROFILE
*/
app.get(
  "/profile",
  authenticate,
  (req, res) => {
    res.json({
      user: req.user,
    });
  }
);

/*
  ORGANIZER ONLY
*/
app.get(
  "/organizer",
  authenticate,
  authorize("ORGANIZER"),
  (req, res) => {
    res.json({
      message:
        "Welcome organizer",
    });
  }
);

/*
  MY BOOKINGS
*/
app.get(
  "/my-bookings",
  authenticate,
  (req, res) => {
    res.json([
      {
        bookingId: 1,
        event: "Tech Conference",
      },
    ]);
  }
);

/*
  SERVER
*/
const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(
      `Server running on port ${PORT}`
    );
  });
}

module.exports = app;