//  עמר סעדיה     יונס יונס  50/2

const express = require('express');
const app = express();

app.use(express.json());


app.use((req , res ,next) => {   //  middleawre  מדפיס אחרי קבלת כל בקשה את פרטי הבקשה

const metho=req.method;
const ur=req.url;
const da=new Date();



console.log(`method  ${metho}    url ${ur}  date  ${da} `)

next();

})

// middleware לבדיקת הרשאות במסלול /admin: אם user=admin הבקשה מועברת, אחרת מוחזרת שגיאת 403"

app.use('/admin', (req, res, next) => {   
  const us = req.query.user                       
if(us==="admin")
  next();

else 
 return  res.status(403).send("Access Deined");

})



app.get('/' ,(req,res) =>{   // בקשה get במסלול הרשאי ומחזיר הודעה מתאימה למשתמש

res.send("ברוכים הבאים לדף הבית")


})


app.get('/admin' ,(req,res) => {   // בקשת get  במסלול admin ומחזיר הודעה מתאימה

  return res.send("ברוכים הבאים לעמוד הניהול");

})

app.get('/public' ,(req,res) =>{  // בקשת get במסלול public ומחזיר למשתמש הודעה מתאימה
res.send("זה דף ציבורי")


})

app.listen(3000, () => {
  console.log("Server running on port 3000");
});