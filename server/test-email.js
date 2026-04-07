import { sendEmail } from './utils/emailService.js';
import dotenv from 'dotenv';

dotenv.config();

// Test sending multiple emails to check if the issue persists
const testMultipleEmails = async () => {
  console.log('Testing multiple email sends...');

  const testEmails = [
    { to: process.env.TEST_EMAIL_1 || 'test1@example.com', subject: 'Test Email 1' },
    { to: process.env.TEST_EMAIL_2 || 'test2@example.com', subject: 'Test Email 2' },
    { to: process.env.TEST_EMAIL_3 || 'test3@example.com', subject: 'Test Email 3' }
  ];

  for (let i = 0; i < testEmails.length; i++) {
    console.log(`Sending test email ${i+1} to ${testEmails[i].to}`);
    
    const mailOptions = {
      from: process.env.SENDER_EMAIL || process.env.SMTP_USER,
      to: testEmails[i].to,
      subject: testEmails[i].subject,
      text: `This is test email ${i+1} sent at ${new Date().toISOString()}\n\nBest regards,\nTest System`
    };

    try {
      const result = await sendEmail(mailOptions);
      if (result.success) {
        console.log(`✓ Email ${i+1} sent successfully to ${testEmails[i].to}`);
      } else {
        console.error(`✗ Email ${i+1} failed to ${testEmails[i].to}:`, result.error.message);
      }
    } catch (error) {
      console.error(`✗ Unexpected error sending email ${i+1}:`, error.message);
    }

    // Add delay between emails to avoid rate limiting
    if (i < testEmails.length - 1) {
      console.log('Waiting 2 seconds before next email...');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }

  console.log('Test completed.');
};

// Run the test
testMultipleEmails().catch(console.error);