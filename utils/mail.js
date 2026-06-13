import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()

const transporter = nodemailer.createTransport({
    service:"gmail",
    port:465,
    secure:true,
    auth:{
        user:process.env.GMAIL_USER,
        pass:process.env.GMAIL_PASS,
    },
})

export const sendMail = async(to,otp) => {
    try{
        const info = await transporter.sendMail({
            from:process.env.GMAIL_USER,
            to,
            subject:"Reset Your Password",
            html:"<p> Your OTP for password reset is <b>${otp}</b>. It expires in <b>5 minutes</b> </p>"
        })
    }catch (error) {
        console.log(`Error in Email:${error}`)
    }
}