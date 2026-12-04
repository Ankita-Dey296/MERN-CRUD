const express = require("express");
const databaseConnection = require("./database");
const bookRouter = require("./routes/book.routes");
const cors = require("cors");

// database connection
databaseConnection();

const app = express();
app.use(express.json());
app.use(cors());

// Define your routes here
app.get("/", (req, res) => {
  res.send("Hello, World!");
});

app.use("/book", bookRouter);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
