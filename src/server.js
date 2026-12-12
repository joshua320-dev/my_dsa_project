const express = require("express");
const path = require("path");

const app = express();

const eventRoutes = require("./routes/events");
const bookingRoutes = require("./routes/bookings");

const authRoutes =
  require("./routes/auth");

  const authenticate =
  require("./middleware/auth");

  const authorize =
  require("./middleware/roles");


app.use(express.json());

app.use(
  express.static(
    path.join(__dirname, "../public")
  )
);

app.use("/events", eventRoutes);

app.use("/bookings", bookingRoutes);

app.use(
  "/auth",
  authRoutes
);

app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
  });
});

app.get(
  "/profile",
  authenticate,
  (req, res) => {

    res.json({
      user: req.user
    });

  }
);

app.get(
  "/organizer",
  authenticate,
  authorize(
    "ORGANIZER"
  ),
  (req, res) => {

    res.json({
      message:
        "Welcome organizer"
    });

  }
);

app.get(
  "/my-bookings",
  authenticate,
  (req, res) => {

    res.json([
      {
        bookingId: 1,
        event:
          "Tech Conference"
      }
    ]);

  }
);

const PORT = 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;