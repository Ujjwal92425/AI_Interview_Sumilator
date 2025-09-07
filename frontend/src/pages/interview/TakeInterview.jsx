import { useState } from 'react'
import { Container, Title, Text, Select, TextInput, Button, Paper, Group } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { useNavigate } from 'react-router-dom'
import { interviewApi } from '../../services/api'
import { useAuthStore } from '../../store/auth'

const difficulties = ['Easy', 'Medium', 'Hard']

export default function TakeInterview() {
  const [topic, setTopic] = useState('Data Structures')
  const [difficulty, setDifficulty] = useState('Medium')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  const { user } = useAuthStore()

  const start = async () => {
    if (!topic || !difficulty) {
      notifications.show({ color: 'red', title: 'Missing details', message: 'Please provide topic and difficulty' })
      return
    }
    setLoading(true)
    try {
      const res = await interviewApi.generateQuestions(topic, difficulty)
      const questions = res.questions || []
      if (!questions.length) {
        notifications.show({ color: 'red', title: 'No questions', message: 'Backend did not return questions' })
        return
      }
      nav('/test', { state: { questions, topic, difficulty } })
    } catch (err) {
      notifications.show({ color: 'red', title: 'Failed to start', message: err?.response?.data?.message || err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Container size="sm" py="xl">
      <Title order={2} mb="sm">Interview setup</Title>
      <Text c="dimmed" mb="lg">
        Choose a topic and difficulty. You will get one question at a time with a rich text editor to answer.
      </Text>

      <Paper withBorder p="md" radius="md">
        <TextInput
          label="Topic"
          description="E.g., Data Structures, System Design, DBMS, Networking, OS"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <Select
          label="Difficulty"
          data={difficulties}
          value={difficulty}
          onChange={setDifficulty}
          mt="md"
        />
        <Group justify="space-between" mt="lg">
          <Button onClick={start} loading={loading}>Start interview</Button>
        </Group>
      </Paper>
    </Container>
  )
}
