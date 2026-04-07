import transporter from "../config/nodemailer.js";

// Unified helper to send emails with consistent defaults and error handling
export const sendEmail = async (mailOptions) => {
  try {
    const info = await transporter.sendMail({
      from: mailOptions.from || process.env.SENDER_EMAIL || process.env.SMTP_USER,
      ...mailOptions,
    });

    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error("Email send error:", error);
    return { success: false, error };
  }
};
