import { motion } from 'framer-motion'
import { Loader2, Lock, Mail, User } from 'lucide-react'
import { useState } from 'react'
import Input from '../components/Input'
import { Link, useNavigate } from 'react-router-dom'
import PasswordStrengthMeter from '../components/PasswordStrengthMeter'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import toast from 'react-hot-toast'
import { signup } from '../features/auth/authSlice'

const Signup = () => {

  const { isLoading } = useAppSelector(state => state.auth)
  const dispatch = useAppDispatch()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const validateForm = () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      toast.error('Please fill all feilds')
      return false
    }else if(password.length < 6){
      toast.error("Password must be at least 6 characters")
      return false
    }
    return true
  }

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    const data = {
      username: name,
      email,
      password
    }

    await dispatch(signup(data))
    toast.success("singed up")
    navigate('/verify-email')
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className='max-w-md w-full bg-gray-800/30 bg-opacity-50 backdrop-filter backdrop-blur-xl rounded-2xl shadow-xl overflow-hidden'
    >
      <div className='p-8'>
        <h2 className='text-3xl font-bold mb-6 text-center bg-gradient-to-t from-green-400 to-emerald-500 text-transparent bg-clip-text'>
          Create Account
        </h2>

        <form onSubmit={handleSignup}>
          <Input icon={User} type='text' placeholder='Full Name' value={name} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setName(e.target.value)} />
          <Input icon={Mail} type='text' placeholder='Email Address' value={email} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} />
          <Input icon={Lock} type='text' placeholder='Password' value={password} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />

          <PasswordStrengthMeter password={password} />
          <button disabled={isLoading} type='submit' className='mt-5 w-full py-3 px-4 bg-gradient-to-t from-green-500 to-emerald-600 text-white font-bold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 outline-none focus:ring-2 focus:ring-green-500 transition duration-200 disabled:opacity-50'>
            {isLoading ? <Loader2 className="mx-auto animate-spin" /> : 'Signup'}
          </button>
        </form>
      </div>

      <div className='px-8 py-4 bg-gray-900 bg-opacity-40 flex justify-center'>
        <p className='text-sm text-gray-400'>
          Already have an account?{' '}
          <Link className='underline text-blue-500' to={'/login'}>Login</Link>
        </p>
      </div>
    </motion.div>
  )
}

export default Signup