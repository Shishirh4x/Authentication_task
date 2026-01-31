// import nodemailer from 'nodemailer';

// export const sendMail = async (email, userId) => {
//   const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const verificationLink = `http://localhost:3000/api/auth/verify/${userId}`;

//   await transporter.sendMail({
//     from: `"Auth System" <${process.env.EMAIL_USER}>`,
//     to: email,
//     subject: "Verify Your Email",
//     html: `
//       <h2>Welcome!</h2>
//       <p>Please click the link below to verify your email:</p>
//       <a href="${verificationLink}">${verificationLink}</a>
//     `,
//   });
// };

import nodemailer from "nodemailer"
import dotenv from "dotenv"
dotenv.config()

const transporter = nodemailer.createTransport({
  service:"gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const sendEmail = async ({ email, subject, html }) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject,
      html,
    });
  } catch (error) {
    console.error("Email error:", error);
    throw new Error("Email could not be sent");
  }
};
