import { VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js"
import { mailClient, mailSender } from "./mail.config.js"

export const sendVerificationEmail = async (email, verificationToken) => {
    const recipients = [{email}]

    try {
        const response = await mailClient.send({
            from: mailSender,
            to: recipients,
            subject: "Verify your email",
            html: VERIFICATION_EMAIL_TEMPLATE.replace('{verificationCode}', verificationToken),
            category: "Email Verification",
        })

        console.log('Verification email sent successfully:', response)
    } catch (error) {
        console.log('Error sending verification email:', error)
        throw new Error('Failed to send verification email');
    }
}