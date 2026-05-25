import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { verifyEmail } from '../redux/slices/authSlice'
import AuthLayout from '../layouts/AuthLayout'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const VerifyEmailPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error, pendingEmail } = useSelector((s) => s.auth)
  const [code, setCode] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await dispatch(verifyEmail(code.trim()))
    if (verifyEmail.fulfilled.match(res)) {
      navigate('/chat')
    }
  }

  return (
    <AuthLayout
      title="Verify your email"
      subtitle={
        pendingEmail
          ? `We sent a code to ${pendingEmail}`
          : 'Enter the code we sent to your email'
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Verification code"
          type="text"
          placeholder="Enter 6-digit code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
          maxLength={10}
          autoComplete="one-time-code"
          className="text-center text-lg tracking-widest font-mono"
        />

        {error && (
          <p className="text-red-400 text-sm bg-red-500 bg-opacity-10 border border-red-500 border-opacity-20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <Button type="submit" isLoading={isLoading} className="w-full mt-1">
          Verify email
        </Button>
      </form>

      <p className="text-center text-muted text-sm mt-5">
        Didn't receive it?{' '}
        <button
          type="button"
          className="text-accent hover:underline"
          onClick={() => {
            /* resend logic can go here */
          }}
        >
          Resend code
        </button>
      </p>
    </AuthLayout>
  )
}

export default VerifyEmailPage
