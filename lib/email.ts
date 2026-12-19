type EmailOptions = {
  to: string;
  subject: string;
  text: string;
};

/**
 * Placeholder mailer: logs the email to the server terminal instead of sending it.
 * Swap the body for a real provider (Resend, Nodemailer/SMTP, ...) when ready.
 */
export async function sendEmail({ to, subject, text }: EmailOptions) {
  console.log(
    `\n--- Email (not actually sent) ---\nTo: ${to}\nSubject: ${subject}\n\n${text}\n---------------------------------\n`,
  );
}
