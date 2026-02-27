const nodemailer=require("nodemailer");

const transporter=
nodemailer.createTransport({
 service:"gmail",
 auth:{
  user:"yourmail@gmail.com",
  pass:"app-password"
 }
});

function sendMail(to,issue){
 transporter.sendMail({
   to,
   subject:"Ticket Created",
   text:`Issue: ${issue}`
 });
}

module.exports=sendMail;
