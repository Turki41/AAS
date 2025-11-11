import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import { Loader2 } from "lucide-react"
import { useAppDispatch, useAppSelector } from "../store/hooks"
import { verifyEmail } from "../features/auth/authSlice"
import toast from "react-hot-toast"

const EmailVerification = () => {
    const {isLoading, user} = useAppSelector(state => state.auth)
    const dispatch = useAppDispatch()

    const [code, setCode] = useState(['', '', '', '', '', '',])
    const inputRef = useRef<(HTMLInputElement | null)[]>([])
    const formRef = useRef<HTMLFormElement>(null)
    const navigate = useNavigate()

    const handleChange = (index: number, value: string) => {
        const newCode = [...code]

        if (value.length > 1) {
            const pastedCode = value.slice(0, 6).split('')
            for (let i = 0; i < 6; i++) {
                newCode[i] = pastedCode[i] || ''
            }
            setCode(newCode)

            //focus on the last non-empty input or the first empty one
            const lastFilledIndex = newCode.findIndex((digit) => digit !== '')
            const focusIndex = lastFilledIndex < 5 ? lastFilledIndex + 1 : 5
            inputRef.current[focusIndex]?.focus()
        } else {
            newCode[index] = value
            setCode(newCode)

            if (value && index < 5) {
                inputRef.current[index + 1]?.focus()
            }
        }
    }

    const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Backspace' && !code[index] && index > 0) {
            inputRef.current[index - 1]?.focus()
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const verificationCode = code.join('')

        try {
            await dispatch(verifyEmail(verificationCode)).unwrap()
            navigate('/')
            toast.success('Email verified')
        } catch (error) {
            toast.error('invalid or expired code')
            return 
        }
    }

    useEffect(() => {
        if(code.every(digit => digit !== '')) {
            formRef.current?.requestSubmit()
        }
    }, [code])
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className='max-w-md w-full p-8 bg-gray-800/30 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
        >
            <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-t from-green-400 to-emerald-500 text-transparent bg-clip-text'>
                Verify Your Email
            </h2>
            <p className="text-center text-gray-300 mb-6">Enter the 6-digit code sent to your email address.</p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="flex justify-between">
                    {code.map((digit, index) => (
                        <input
                            key={index}
                            ref={(el) => {inputRef.current[index] = el}}
                            type="text"
                            maxLength={6}
                            value={digit}
                            onChange={(e) => handleChange(index, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(index, e)}
                            className="w-12 h-12 text-center text-2xl font-bold bg-gray-700 text-white border-2 border-gray-600 rounded-lg focus:border-green-500 outline-none" />
                    ))}
                </div>

                <button disabled={isLoading || code.some((digit) => !digit)} type='submit' className='mt-5 w-full py-3 px-4 bg-gradient-to-t from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 outline-none focus:ring-2 focus:ring-green-500 transition duration-200 disabled:opacity-50'>
                    {isLoading ? <Loader2 className="mx-auto animate-spin" /> : 'Verify'}
                </button>
            </form>
            <button onClick={() => console.log(user)}>user</button>
        </motion.div>
    )
}

export default EmailVerification