import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { registerUser, setPendingEmail } from '../redux/slices/authSlice'
import AuthLayout from '../layouts/AuthLayout'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'

const RegisterPage = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isLoading, error } = useSelector((s) => s.auth)

  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    const res = await dispatch(registerUser(form))
    if (registerUser.fulfilled.match(res)) {
      dispatch(setPendingEmail(form.email))
      navigate('/verify-email')
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start chatting with AI — it's free"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Name"
          type="text"
          name="name"
          placeholder="Alex Johnson"
          value={form.name}
          onChange={handleChange}
          required
          autoComplete="name"
        />
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          required
          autoComplete="email"
        />
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Min. 8 characters"
          value={form.password}
          onChange={handleChange}
          required
          minLength={8}
          autoComplete="new-password"
        />

        {error && (
          <p className="text-red-400 text-sm bg-red-500 bg-opacity-10 border border-red-500 border-opacity-20 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <Button type="submit" isLoading={isLoading} className="w-full mt-1">
          Create account
        </Button>
      </form>

      <p className="text-center text-muted text-sm mt-5">
        Already have an account?{' '}
        <Link to="/login" className="text-accent hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}

export default RegisterPage
