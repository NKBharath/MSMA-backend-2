const { compare } = require('bcrypt');
const db = require('../../config/db');
const jwt = require('jsonwebtoken');

const generatetoken = (id) =>{
    return jwt.sign({id: id, role: "logistics_officer"}, "secret123", {expiresIn: "1h"});
}

const loginLogisticsOfficer = async (req, res) =>{
    try{
      const {username, password} = req.body;
      const sql = "SELECT * FROM users WHERE username = ? AND role = 'logistics officer'";
      db.get(sql, [username], async(error, user)=>{
        if(error){
          console.error("DB Error", error);
          return res.status(500).json({message: "Internal Server Error"});
        }
      
      if(!user) return res.status(400).json({message: "No data found"});

      const isMatch = await compare(password, user.password);
      if(!isMatch) return res.status(400).json({message: "Invalid Credentials"});

        db.get(`SELECT * FROM logistics_bases WHERE logistics_officer_id = ?`, [user.user_id], (error, base) => {
          if (error) {
            console.error("DB Error:", error);
            return res.status(500).json({ message: "Internal Server Error" });
          }
          if (!base) return res.status(400).json({ message: "No base found" });
          const token = generatetoken(base.base_id);
          return res.status(200).json({
            success: true,
            message: "login successful",
            token: token,
            user: {
              id: base.base_id,
              username: user.username,
              role: user.role
            }
      })
        });
      }
      
    )
    }catch(error){
      console.error("Error logging in logistics officer:", error);
      res.status(500).json({message: "Internal Server Error"});
    }
}

module.exports= {loginLogisticsOfficer}