import { useLocation, useNavigate } from 'react-router-dom'
import { Container, Title, Card, Text, Group, Button, Grid, Paper, ScrollArea, Collapse } from '@mantine/core'
import { useState } from 'react'

export default function Analysis() {
  const loc = useLocation()
  const nav = useNavigate()
  const interview = loc.state?.interview
  const [expanded, setExpanded] = useState({})

  if (!interview) {
    return (
      <Container size="md" py="xl">
        <Title order={3} mb="sm">No analysis to show</Title>
        <Text c="dimmed">Please complete an interview first.</Text>
        <Button mt="md" onClick={() => nav('/interview')}>Take Interview</Button>
      </Container>
    )
  }

  return (
    <Container size="lg" py="xl">
      <Group justify="space-between" mb="md">
        <Title order={2}>Analysis</Title>
        <Button onClick={() => nav('/interview')}>Retake Interview</Button>
      </Group>
      <Text c="dimmed" mb="md">{interview.topic} • {interview.difficulty}</Text>

      <Grid gutter="lg">
        <Grid.Col span={{ base: 12, md: 8 }}>
          {interview.evaluations?.map((ev, i) => {
            const isExpanded = expanded[i]
            return (
              <Card key={i} withBorder radius="md" p="md" mb="md">
                <Text fw={600}>Q{i + 1}. {ev.question}</Text>

                {/* Answer Section */}
                <Text mt="xs" size="sm" c="dimmed">Your answer:</Text>
                <Paper p="sm" withBorder radius="sm" mt={4} style={{ maxHeight: isExpanded ? 'none' : 200, overflow: 'hidden' }}>
                  <div dangerouslySetInnerHTML={{ __html: ev.answer }} />
                </Paper>
                {ev.answer?.length > 300 && (
                  <Button
                    size="xs"
                    variant="subtle"
                    mt="xs"
                    onClick={() => setExpanded(prev => ({ ...prev, [i]: !isExpanded }))}
                  >
                    {isExpanded ? 'Show less' : 'Show more'}
                  </Button>
                )}

                {/* Marks + Feedback */}
                <Group mt="sm" justify="space-between">
                  <Text>Marks: <b>{ev.marks}</b> / 10</Text>
                </Group>
                <Text mt="xs" size="sm" c="dimmed">Feedback:</Text>
                <Paper p="sm" withBorder radius="sm" mt={4}>
                  <div>{ev.feedback}</div>
                </Paper>
              </Card>
            )
          })}
        </Grid.Col>

        
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card withBorder radius="md" p="md" mb="md">
            <Title order={4} mb="xs">Advice</Title>
            <Text><b>Strengths:</b> {interview?.summary?.strengths || '—'}</Text>
            <Text mt="xs"><b>Weaknesses:</b> {interview?.summary?.weaknesses || '—'}</Text>
          </Card>
        </Grid.Col>
      </Grid>
    </Container>
  )
}
