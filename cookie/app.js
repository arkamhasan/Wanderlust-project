const express = require("express");
const app = express();
const port = 8080;
const cookieParser = require("cookie-parser");
app.use(cookieParser("secretcode"));
const session = require("express-session");
const flash = require("connect-flash");
const path = require("path");

const sessionOption = {
  secret: "mysuperseceretstring",
  resave: false,
  saveUninitialized: true,
};

app.use(session(sessionOption));
app.use(flash());

app.use((req, res, next) => {
  res.locals.msg = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/register", (req, res) => {
  let { name = "unknown" } = req.query;
  req.session.name = name;

  if (name == "unknown") {
    req.flash("error", "user not registered");
  } else {
    req.flash("success", "massege was send successfully");
  }
  res.redirect("/hellow");
});

app.get("/hellow", (req, res) => {
  res.render("page.ejs", { name: req.session.name });
});

// app.get("/", (req, res) => {
//   if (req.session.count) {
//     req.session.count++;
//   } else {
//     req.session.count = 1;
//   }
//   res.send(`number is ${req.session.count}`);
// });

app.listen(port, () => {
  console.log("app was listning");
});
