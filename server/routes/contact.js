import express from 'express'
import nodemailer from 'nodemailer'
import validateContact from '../middleware/validateContact.js'

const router = express.Router()

router.post('/contact', validateContact, async (req, res) => {
  const { name, email, message } = req.body

  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    })

    // Email options
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'abhishekkalimath08@gmail.com',
      subject: `Portfolio Contact: Message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
      replyTo: email
    }

    // Send email
    await transporter.sendMail(mailOptions)

    console.log('Contact form submission received:', { name, email })
    return res.json({ 
      success: true, 
      message: 'Message sent successfully! I\'ll get back to you soon.' 
    })
  } catch (error) {
    console.error('Error sending email:', error)
    return res.status(500).json({ 
      success: false, 
      message: 'Failed to send message. Please try again later.' 
    })
  }
})

export default router
