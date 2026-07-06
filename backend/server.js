require("dotenv").config();
const connectDB = require("./src/config/db");
const app = require("./src/app");

const PORT = process.env.PORT || 5000;

connectDB().then((dbConnected) => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    if (!dbConnected) {
      console.warn(
        "Server started without a database connection. Authentication routes will be unavailable until MongoDB is reachable."
      );
    }
  });
});