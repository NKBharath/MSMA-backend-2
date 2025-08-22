  const db = require("./config/db");

  const seedDatabase = async (req, res) => {
    try {
      db.run(

        `DELETE FROM asset_storage;
DELETE FROM sqlite_sequence WHERE name='asset_storage';
`,

        (err) => {
          if (err) {
            console.error("Error inserting user:", err);
            return res
              .status(500)
              .json({ message: "Failed to insert user", error: err.message });
          }
          res.status(201).json({ message: "User inserted successfully" });
        }
      );
    } catch (error) {
      console.error("Error seeding database:", error);
      res.status(500).json({ message: "Internal Server Error" });
    }
  };

  module.exports = { seedDatabase };
