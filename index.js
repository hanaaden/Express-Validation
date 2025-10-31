const { check, validationResult } = require("express-validator");

const bodyparser = require("body-parser");
const express = require("express");
const path = require("path");
const app = express();

var PORT = process.env.port || 3000;


app.set("views", path.join(__dirname));
app.set("view engine", "ejs");


app.use(bodyparser.urlencoded({ extended: false }));
app.use(bodyparser.json());

app.get("/", function (req, res) {
  res.render("SampleForm");
});
app.post(
  "/saveData",
  [
    check("email")
      .isEmail()
      .withMessage("Please enter a valid email address")
      .isLength({ min: 10, max: 30 })
      .withMessage("Email length should be 10 to 30 characters"),
    check("name")
      .isLength({ min: 10, max: 20 })
      .withMessage("Name length should be 10 to 20 characters"),
    check("mobile")
      .isLength({ min: 10, max: 10 })
      .withMessage("Mobile number should contain 10 digits")
      .isNumeric()
      .withMessage("Mobile number must contain only digits"),
    check("password")
      .isLength({ min: 8, max: 10 })
      .withMessage("Password length should be 8 to 10 characters"),
  ],
  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
     
      return res.status(400).json({ errors: errors.array() });
    } else {
      res.send("Successfully validated");
    }
  }
);

app.listen(PORT, function (error) {
  if (error) throw error;
  console.log("Server created Successfully on PORT ", PORT);
});
