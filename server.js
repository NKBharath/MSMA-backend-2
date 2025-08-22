const express = require("express");
const cors = require("cors");
const adminRoutes = require("./src/routes/adminRoutes");
const baseCommanderRoutes = require("./src/routes/baseCommanderRoutes");
const logisticsRoutes = require("./src/routes/logisticsRoutes")
const app = express();
const db = require("./config/db");
require("./models/initDB");
const { seedDatabase } = require("./seeddata");
const bcrypt = require('bcrypt');
const apiLogger = require("./src/middleware/apilogs");

// const password = 'logisticcharlie'; 
// const saltRounds = 10;

// bcrypt.hash(password, saltRounds, (err, hash) => {
//     if(err) {
//         console.error(err);
//         return;
//     }
//     console.log("Hashed Password:", hash);
// });


app.use(cors({
  origin: ['http://localhost:5173', 'https://msma-frontend.vercel.app'], 
  credentials: true, 
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(express.json());
app.use(apiLogger);

app.get("/", (req, res) => {
  res.status(200).json({ message: "MSMA Backend is running" });
});

app.use("/api/seed", seedDatabase);
app.use("/api/admin", adminRoutes);
app.use("/api/base-commander", baseCommanderRoutes);
app.use("/api/logistics-officer", logisticsRoutes)
db.serialize(()=>{
    console.log("SQL lite Database ready to use");
})
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
