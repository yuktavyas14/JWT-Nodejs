const express= require("express");
const db= require("../db/db");
const bcrypt= require("bcryptjs");
const jwt= require("jsonwebtoken");
const router = express.Router();



router.post('/register', async(req,res)=>{
    const {username,password}= req.body;
    const hashed = await bcrypt.hash(password,10);

    const query= "INSERT INTO users (username,password) VALUES (?, ?)";
    db.query(query, [username,hashed], (err, results)=>{
        if(err){
            console.log(err)
            return res.status(400).json({message:"user already exist"});
        }
        res.json({message:"user registered"});
    })

})

router.post('/login', (req, res) => {
    const { username, password } = req.body;
    const query = "SELECT * FROM users WHERE username = ?";
  
    db.query(query, [username], async (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
      }
  
      if (result.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
  
      const user = result[0];
      const isMatch = await bcrypt.compare(password, user.password);
  
      if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
      }
  
      const token = jwt.sign({ id: user.id }, process.env.J, { expiresIn: '1h' });
      res.json({ token });
    });
  });
  
module.exports = router;