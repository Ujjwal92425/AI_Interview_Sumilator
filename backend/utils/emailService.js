const nodemailer = require("nodemailer");

const sendResultEmail = async (to, result) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to,
    subject: "Your AI Interview Result",
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: auto; border: 1px solid #ddd; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);">
        <div style="background-color: #4CAF50; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0;">AI Interview Report</h1>
        </div>
        <div style="padding: 20px;">
          <h2 style="color: #4CAF50;">Summary</h2>
          <p><b>Strengths:</b> ${result.summary.strengths}</p>
          <p><b>Weaknesses:</b> ${result.summary.weaknesses}</p>
          <hr style="border: 0; border-top: 1px solid #ddd; margin: 20px 0;">
          <h3 style="color: #4CAF50;">Detailed Feedback</h3>
          <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
            <thead>
              <tr style="background-color: #f9f9f9; border-bottom: 2px solid #4CAF50;">
                <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Question</th>
                <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Answer</th>
                <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Marks</th>
                <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Feedback</th>
              </tr>
            </thead>
            <tbody>
  ${result.evaluations
    .map(
      (evaluation) => `
        <tr>
          <td style="padding: 10px; border: 1px solid #ddd; max-width: 200px; word-wrap: break-word; white-space: pre-wrap;">${evaluation.question}</td>
          <td style="padding: 10px; border: 1px solid #ddd; max-width: 250px; word-wrap: break-word; white-space: pre-wrap; max-height: 150px; overflow-y: auto;">${evaluation.answer}</td>
          <td style="padding: 10px; border: 1px solid #ddd;">${evaluation.marks}</td>
          <td style="padding: 10px; border: 1px solid #ddd; max-width: 250px; word-wrap: break-word; white-space: pre-wrap;">${evaluation.feedback}</td>
        </tr>
      `
    )
    .join("")}
</tbody>

          </table>
        </div>
        <div style="background-color: #f1f1f1; color: #555; text-align: center; padding: 10px; border-top: 1px solid #ddd;">
          <p style="margin: 0;">Thank you for using MockAI!</p>
        </div>
      </div>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendResultEmail;
