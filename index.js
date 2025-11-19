const express = require("express");
const mongoose = require("mongoose");
const routes = require("./Modules/mod_controller"); 
const orgRoutes = require("./Organisation/org_controller");
const userRoutes = require("./User/user_controller");
const loginRoutes = require("./User/login_controller");
const pocRoutes = require("./Poc/poc_controller");
const expertRoutes = require("./Poc/expert_controller");
const testcaseRoutes = require("./Test/testcase_controller");
const mcqRoutes = require("./Test/mcq_controller");
const codingRoutes = require("./Test/coding_controller");
const testRoutes = require("./Test/test_controller");
const reportRoutes = require("./Report/result_controller");
const individualRoutes = require("./Report/individual_controller");
const cors = require('cors');


require('dotenv').config();



// Initialize Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());
app.use(cors());

// Mount the routes
app.use("/api", routes);
app.use("/api", orgRoutes);
app.use("/api", userRoutes);
app.use("/api", loginRoutes);
app.use("/api", pocRoutes);
app.use("/api", expertRoutes);
app.use("/api", testcaseRoutes);
app.use("/api", mcqRoutes);
app.use("/api", codingRoutes);
app.use("/api", testRoutes);
app.use("/api", reportRoutes);
app.use("/api",individualRoutes);


// MongoDB connection
const mongoURI = process.env.MONGO_URI || "mongodb+srv://dharunprakash:12345@cluster0.tttb0r3.mongodb.net/monolithic?retryWrites=true&w=majority&appName=Cluster0"; 
mongoose.connect(mongoURI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("MongoDB connection error:", error));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});