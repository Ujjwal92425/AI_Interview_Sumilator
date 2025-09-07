import { useState } from 'react'
import { TextInput, PasswordInput, Button, Paper, Title, Text, Container } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../../services/api'
import { useAuthStore } from '../../store/auth'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const { login } = useAuthStore()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await authApi.signup(name, email, password)
      login({ token: res.token, email, name })
      notifications.show({ title: 'Welcome!', message: res.message || 'Account created' })
      nav('/')
    } catch (err) {
      notifications.show({ color: 'red', title: 'Signup failed', message: err?.response?.data?.message || err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container size={420} my="xl">
      <Title ta="center">Create an account</Title>
      <Text c="dimmed" size="sm" ta="center" mt={5}>
        Already have an account? <Link to="/login">Log in</Link>
      </Text>

      <Paper withBorder shadow="sm" p="md" mt="md" radius="md" component="form" onSubmit={submit}>
        <TextInput label="Name" required value={name} onChange={(e) => setName(e.target.value)} />
        <TextInput label="Email" required mt="md" value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordInput label="Password" required mt="md" value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button fullWidth mt="lg" type="submit" loading={loading}>Sign up</Button>
      </Paper>
    </Container>
  )
}
