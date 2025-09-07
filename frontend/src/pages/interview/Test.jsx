import { useEffect, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Container, Title, Button, Card, Text, Group, Skeleton } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import RichAnswerEditor from '../../components/RichAnswerEditor'
import { interviewApi } from '../../services/api'
import { useAuthStore } from '../../store/auth'

export default function Test() {
  const loc = useLocation()
  const nav = useNavigate()
  const questions = loc.state?.questions || []
  const topic = loc.state?.topic
  const difficulty = loc.state?.difficulty
  const { user } = useAuthStore()
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState(() => questions.map(() => ''))
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!questions.length) nav('/interview')
  }, [questions, nav])

  const currentQ = questions[idx] || ''

  const next = () => {
    if (idx < questions.length - 1) setIdx((i) => i + 1)
  }

  const submit = async () => {
    setSubmitting(true)
    try {
      const payload = {
        userId: user?.id,
        topic,
        difficulty,
        questions,
        answers,
        email: user?.email
      }
      const res = await interviewApi.evaluate(payload)
      if (res?.success) {
        notifications.show({ title: 'Submitted', message: 'Evaluation complete. See analysis.', })
        nav('/analysis', { state: { interview: res.interview } })
      } else {
        throw new Error('Evaluation failed')
      }
    } catch (err) {
      notifications.show({ color: 'red', title: 'Submit failed', message: err?.response?.data?.message || err.message })
    } finally {
      setSubmitting(false)
    }
  }

  if (!questions.length) {
    return (
      <Container size="sm" py="xl">
        <Skeleton height={24} mb="sm" />
        <Skeleton height={200} radius="md" />
      </Container>
    )
  }

  return (
    <Container size="sm" py="xl">
      <Title order={3} mb="md">{topic} • {difficulty}</Title>
      <Card withBorder radius="md" p="md">
        <Text fw={600} mb="xs">Question {idx + 1} of {questions.length}</Text>
        <Text mb="md">{currentQ}</Text>
        <RichAnswerEditor
          value={answers[idx]}
          onChange={(val) => setAnswers((arr) => arr.map((a, i) => i === idx ? val : a))}
        />
        <Group justify="space-between" mt="md">
          <Button variant="default" disabled={idx === 0} onClick={() => setIdx(i => i - 1)}>Back</Button>
          {idx < questions.length - 1 ? (
            <Button onClick={next}>Next</Button>
          ) : (
            <Button onClick={submit} loading={submitting}>Submit</Button>
          )}
        </Group>
      </Card>
    </Container>
  )
}
