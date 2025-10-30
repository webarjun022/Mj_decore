import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const formData = await request.json();
    
    // Create a Nodemailer transporter using Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // Email content
    const mailOptions = {
      from: `"MJ Decor Website" <${process.env.EMAIL_USER}>`,
      to: 'mjdecorr25@gmail.com',
      subject: `New Event Booking: ${formData.eventType}`,
      html: `
        <h2>New Event Booking Request</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Phone:</strong> ${formData.phone}</p>
        <p><strong>Event Type:</strong> ${formData.eventType}</p>
        <p><strong>Date:</strong> ${formData.date}</p>
        <p><strong>Number of Guests:</strong> ${formData.guestCount}</p>
        <p><strong>Message:</strong></p>
        <p>${formData.message || 'No additional message provided.'}</p>
        <br/>
        <p>This email was sent from the MJ Decor website contact form.</p>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email' },
      { status: 500 }
    );
  }
}
