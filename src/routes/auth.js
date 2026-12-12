const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getDb = require("../data/database");

const router = express.Router();

/*
  SIGNUP
*/
router.post("/signup", async (req, res) => {
  try {
    const { email, password, role } =
      req.body;

    const db = await getDb();

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    await db.run(
      `
      INSERT INTO users
      (email, password, role)
      VALUES (?, ?, ?)
      `,
      [
        email,
        hashedPassword,
        role,
      ]
    );

    res.status(201).json({
      message:
        "User created",
    });

  } catch (error) {

    res.status(400).json({
      error: error.message,
    });

  }
});

/*
  LOGIN
*/
router.post("/login", async (req, res) => {

  try {

    const {
      email,
      password
    } = req.body;

    const db =
      await getDb();

    const user =
      await db.get(
        `
        SELECT *
        FROM users
        WHERE email = ?
        `,
        [email]
      );

    if (!user) {

      return res
        .status(401)
        .json({
          error:
            "Invalid credentials",
        });

    }

    const match =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!match) {

      return res
        .status(401)
        .json({
          error:
            "Invalid credentials",
        });

    }

    const token =
      jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        "secret-key"
      );

    res.json({
      token,
    });

  } catch (error) {

    res.status(500).json({
      error:
        error.message,
    });

  }

});

module.exports = router;