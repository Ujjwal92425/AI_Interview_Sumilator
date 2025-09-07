import { useState } from 'react'
import { TextInput, PasswordInput, Button, Paper, Title, Text, Container } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { authApi } from '../../services/api'
import { useAuthStore } from '../../store/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const loc = useLocation()
  const { login } = useAuthStore()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await authApi.login(email, password)
      login({ token: res.token, email })
      notifications.show({ title: 'Welcome back!', message: res.message || 'Login successful' })
      nav(loc.state?.from || '/')
    } catch (err) {
      notifications.show({ color: 'red', title: 'Login failed', message: err?.response?.data?.message || err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container size={420} my="xl">
      <Title ta="center">Log in</Title>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Don't have an account? <Link to="/signup">Create account</Link>
      </Text>

      <Paper withBorder shadow="sm" p="md" mt="md" radius="md" component="form" onSubmit={submit}>
        <TextInput label="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordInput label="Password" required mt="md" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button fullWidth mt="lg" type="submit" loading={loading}>Log in</Button>
      </Paper>
    </Container>
  )
}
