import nodemailer from 'nodemailer';

// Configure Brevo SMTP with pooling to handle multiple emails reliably
const transporter = nodemailer.createTransport({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false, // STARTTLS on 587
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
    // Connection pooling significantly improves reliability for multiple sends
    pool: true,
    maxConnections: 5,
    maxMessages: 1, // Send one message per connection to avoid issues with some providers
    // Keep the connection alive across multiple messages
    keepAlive: true,
    // Conservative rate limits to avoid provider throttling
    rateDelta: 1000, // 1s window
    rateLimit: 1,   // max 1 message per second to avoid rate limiting
    // TLS options if provider requires specific ciphers
    tls: {
        rejectUnauthorized: true,
    },
});

// Test connection on startup
transporter.verify((error, success) => {
    if (error) {
        console.error('Nodemailer verification failed:', error);
    } else {
        console.log('Nodemailer ready to send emails');
    }
});

export default transporter;







