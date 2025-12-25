var createError = require('http-errors');
require('dotenv').config();

var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
const connectDB = require("./config/db");
const productRoutes = require("./routes/products");
const productFieldRoutes = require("./routes/productfeild");
// const designRoutes = require("./routes/design");
connectDB();


var app = express();

// CORS configuration - must be before routes
app.use(cors({
  origin: '*', // Allow all origins (change to specific origin in production)
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use("/api/products", productRoutes);
app.use("/api/productfeild", productFieldRoutes);
// app.use("/productfield", productFieldRoutes); // Also mount with correct spelling
// app.use("/designs", require("./routes/design"));
// app.use("/designs", designRoutes);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  console.log("❌ 404 Error - Route not found:");
  console.log("   Method:", req.method);
  console.log("   URL:", req.originalUrl);
  console.log("   Path:", req.path);
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  console.error("❌ Error Handler Triggered:");
  console.error("   Status:", err.status || 500);
  console.error("   Message:", err.message);
  console.error("   URL:", req.originalUrl);
  console.error("   Method:", req.method);
  
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // If it's a 404, return JSON instead of rendering
  if (err.status === 404) {
    return res.status(404).json({
      error: "Route not found",
      message: `${req.method} ${req.originalUrl} - This route does not exist`,
      availableRoutes: {
        products: ["GET /api/products/show", "POST /api/products/add"],
        productfield: ["GET /api/productfeild", "POST /api/productfeild/addfeild"]
      }
    });
  }

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
