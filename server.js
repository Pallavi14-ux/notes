const express = require("express");
const mysql = require("mysql2");
const multer = require("multer");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));
app.use("/uploads", express.static("uploads"));

const db = mysql.createConnection({
host:"localhost",
user:"root",
password:"Shetty@14",
database:"notes_portal"
});

db.connect(err=>{
if(err) throw err;
console.log("MySQL Connected");
});

const storage = multer.diskStorage({
destination:"uploads/",
filename:(req,file,cb)=>{
cb(null,Date.now()+"-"+file.originalname);
}
});

const upload = multer({storage:storage});

app.post("/register",(req,res)=>{
const {role,name,year,branch,email,password}=req.body;

db.query(
"INSERT INTO users(role,name,year,branch,email,password) VALUES (?,?,?,?,?,?)",
[role,name,year,branch,email,password],
(err,result)=>{
if(err) throw err;
res.send("User Registered");
}
);
});

app.post("/login",(req,res)=>{
const {email,password}=req.body;

db.query(
"SELECT * FROM users WHERE email=? AND password=?",
[email,password],
(err,result)=>{
if(result.length>0){
res.json({success:true,user:result[0]});
}else{
res.json({success:false});
}
}
);
});

app.post("/upload",upload.single("file"),(req,res)=>{

const title=req.body.title;
const filename=req.file.filename;
const uploaded_by=req.body.uploaded_by;

db.query(
"INSERT INTO documents(title,filename,uploaded_by) VALUES (?,?,?)",
[title,filename,uploaded_by],
(err,result)=>{
if(err) throw err;
res.send("File Uploaded");
}
);
});

app.get("/documents",(req,res)=>{
db.query("SELECT * FROM documents",(err,result)=>{
res.json(result);
});
});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});


app.get("/", (req, res) => {
res.sendFile(__dirname + "/public/intro.html");
});