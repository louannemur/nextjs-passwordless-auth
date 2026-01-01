import { Resend } from 'resend'

// Initialize Resend only if API key is available
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

const FROM_EMAIL = process.env.FROM_EMAIL || 'noreply@example.com'
const FROM_NAME = process.env.FROM_NAME || 'My App'
const APP_NAME = process.env.NEXT_PUBLIC_APP_NAME || 'My App'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

export interface EmailOptions {
  to: string
  subject: string
  html: string
  text?: string
}

/**
 * Send an email using Resend
 * Falls back to console logging if Resend is not configured (development mode)
 */
export async function sendEmail(options: EmailOptions) {
  // If Resend is not configured, log and return early
  if (!resend) {
    console.warn('Email service not configured (missing RESEND_API_KEY). Email details:')
    console.log('To:', options.to)
    console.log('Subject:', options.subject)
    console.log('Text:', options.text || options.html)
    return { id: 'mock-' + Date.now() }
  }

  try {
    const { data, error } = await resend.emails.send({
      from: `${FROM_NAME} <${FROM_EMAIL}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    })

    if (error) {
      console.error('Resend error:', error)
      throw new Error(`Failed to send email: ${error.message}`)
    }

    console.log('Email sent successfully:', data)
    return data
  } catch (error) {
    console.error('Failed to send email:', error)
    throw error
  }
}

/**
 * Send email verification link to new users
 * @param email - User's email address
 * @param displayName - User's display name
 * @param verificationToken - Unique verification token
 */
export async function sendVerificationEmail(
  email: string,
  displayName: string,
  verificationToken: string
) {
  const verificationUrl = `${APP_URL}/verify-email?token=${verificationToken}`

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Verify Your Email</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f8f9fa; border-radius: 10px; padding: 30px; margin-bottom: 20px;">
          <h1 style="color: #2d3748; margin: 0 0 20px 0; font-size: 28px; font-weight: 400;">Welcome to ${APP_NAME}!</h1>
          <p style="font-size: 16px; margin-bottom: 20px;">Hi ${displayName},</p>
          <p style="font-size: 16px; margin-bottom: 20px;">Thank you for signing up! Please verify your email address to complete your registration.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verificationUrl}" style="background-color: #4a5568; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 500; display: inline-block;">Verify Email Address</a>
          </div>
          <p style="font-size: 14px; color: #666; margin-top: 30px;">If the button doesn't work, copy and paste this link into your browser:</p>
          <p style="font-size: 14px; color: #4a5568; word-break: break-all;">${verificationUrl}</p>
        </div>
        <p style="font-size: 13px; color: #999; text-align: center;">This link will expire in 24 hours. If you didn't create an account, you can safely ignore this email.</p>
      </body>
    </html>
  `

  const text = `
Welcome to ${APP_NAME}!

Hi ${displayName},

Thank you for signing up! Please verify your email address to complete your registration.

Click here to verify: ${verificationUrl}

This link will expire in 24 hours. If you didn't create an account, you can safely ignore this email.
  `

  return sendEmail({
    to: email,
    subject: `Verify your ${APP_NAME} account`,
    html,
    text,
  })
}

/**
 * Send login code for passwordless authentication
 * @param email - User's email address
 * @param displayName - User's display name
 * @param loginCode - 6-digit one-time code
 */
export async function sendLoginCodeEmail(
  email: string,
  displayName: string,
  loginCode: string
) {
  const loginUrl = `${APP_URL}/login?code=${loginCode}`

  // In development, also log the code to console
  if (process.env.NODE_ENV === 'development') {
    console.log('\n=== LOGIN CODE ===')
    console.log(`Email: ${email}`)
    console.log(`Code: ${loginCode}`)
    console.log(`Link: ${loginUrl}`)
    console.log('==================\n')
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Your Login Code</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f8f9fa; border-radius: 10px; padding: 30px; margin-bottom: 20px;">
          <h1 style="color: #2d3748; margin: 0 0 20px 0; font-size: 24px; font-weight: 500;">Sign in to ${APP_NAME}</h1>
          <p style="font-size: 16px; margin-bottom: 20px;">Hi ${displayName},</p>
          <p style="font-size: 16px; margin-bottom: 20px;">Click the button below to sign in to your account:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${loginUrl}" style="background-color: #4a5568; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: 500; display: inline-block;">Sign In</a>
          </div>
          <p style="font-size: 16px; margin: 20px 0;">Or enter this code manually:</p>
          <div style="background-color: white; border: 2px solid #4a5568; border-radius: 8px; padding: 20px; text-align: center; margin: 20px 0;">
            <span style="font-size: 32px; font-weight: 700; letter-spacing: 4px; color: #2d3748; font-family: 'Courier New', monospace;">${loginCode}</span>
          </div>
          <p style="font-size: 14px; color: #666; margin-top: 30px;">If the button doesn't work, copy and paste this link into your browser:</p>
          <p style="font-size: 14px; color: #4a5568; word-break: break-all;">${loginUrl}</p>
        </div>
        <p style="font-size: 13px; color: #999; text-align: center;">This code will expire in 15 minutes. If you didn't request this code, you can safely ignore this email.</p>
      </body>
    </html>
  `

  const text = `
Sign in to ${APP_NAME}

Hi ${displayName},

Here's your one-time login code: ${loginCode}

Or click this link to sign in: ${loginUrl}

This code will expire in 15 minutes. If you didn't request this code, you can safely ignore this email.
  `

  return sendEmail({
    to: email,
    subject: `Your ${APP_NAME} login code`,
    html,
    text,
  })
}
