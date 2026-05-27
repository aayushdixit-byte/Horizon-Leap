// src/app/api/contact/route.js
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { firstName, lastName, businessType, countryCode, phone, email } =
      await request.json();

    // 1. Create a transporter using a free service (e.g., Gmail)
    // For Gmail: You must generate an "App Password" in your Google Account security settings
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com", // Hostinger's official outgoing SMTP server
      port: 465, // Secure SSL port rule
      secure: true, // True for port 465
      auth: {
        user: process.env.EMAIL_USER, // Your Hostinger custom domain email
        pass: process.env.EMAIL_PASS, // The 16-character Hostinger App Password
      },
    });

    // 2. Setup email layout details
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Sends the lead notification to yourself
      replyTo: email,
      subject: `🔥 New Strategy Call Lead: ${firstName} ${lastName}`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; background-color: #050505; color: #fff; border-radius: 12px;">
          <h2 style="color: #D86646;">New Horizon Leap Lead Captured</h2>
          <hr style="border-color: #222;" />
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Business Type:</strong> ${businessType}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${countryCode} ${phone}</p>
        </div>
      `,
    };

    // 3. Fire the email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: "Lead captured successfully!" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Nodemailer Error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 },
    );
  }
}
