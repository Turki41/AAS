import { PASSWORD_RESET_REQUEST_TEMPLATE, PASSWORD_RESET_SUCCESS_TEMPLATE, VERIFICATION_EMAIL_TEMPLATE } from "./emailTemplates.js"
import { mailClient, mailSender } from "./mail.config.js"

export const sendVerificationEmail = async (email, verificationToken) => {
    const recipients = [{ email }]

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

export const sendVerifiedEmail = async (name, email) => {
    const recipients = [{ email }]

    try {
        const response = await mailClient.send({
            from: mailSender,
            to: recipients,
            template_uuid: "0634dd4e-6b3a-48bf-b3d0-4779c36cffcc",
            template_variables: {
                "name": name,
                "company_info_name": 'email',
                "company_info_address": "Test_Company_info_address",
                "company_info_city": "Test_Company_info_city",
                "company_info_zip_code": "Test_Company_info_zip_code",
                "company_info_country": "Test_Company_info_country"
            }
        })
        console.log('Verified email sent successfully:', response)
    } catch (error) {
        console.log('Error sending verified email:', error)
        throw new Error('Failed to send verified email');
    }
}

export const sendPasswordResetEmail = async (email, resetURL) => {
    const recipients = [{ email }]

    try {
        const response = await mailClient.send({
            from: mailSender,
            to: recipients,
            subject: "Reset password",
            html: PASSWORD_RESET_REQUEST_TEMPLATE.replace('{resetURL}', resetURL),
            category: "Password Reset",
        })
        console.log('Password reset email sent successfully:', response)
    } catch (error) {
        console.log('Error sending password reset email:', error)
        throw new Error('Failed to send password reset email'); 
    }
}

export const sendResetSuccessEmail = async (email) => {
    const recipients = [{ email }]

    try {
        const response = await mailClient.send({
            from: mailSender,
            to: recipients,
            subject: "Password Reset Successful",
            html: PASSWORD_RESET_SUCCESS_TEMPLATE,
            category: "Password Reset Success",
        })
        console.log('Password reset success email sent successfully:', response)
    } catch (error) {
        console.log('Error sending password reset success email:', error)
        throw new Error('Failed to send password reset success email'); 
    }
}