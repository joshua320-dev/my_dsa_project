const jwt =
  require("jsonwebtoken");

function authenticate(
  req,
  res,
  next
) {

  const header =
    req.headers.authorization;

  if (!header) {

    return res
      .status(401)
      .json({
        error:
          "Token required"
      });

  }

  const token =
    header.replace(
      "Bearer ",
      ""
    );

  try {

    req.user =
      jwt.verify(
        token,
        "secret-key"
      );

    next();

  } catch {

    return res
      .status(401)
      .json({
        error:
          "Bad token"
      });

  }

}

module.exports =
  authenticate;