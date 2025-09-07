import { Button, Container, Title, Text, Group, Card, Avatar, Grid, Paper } from '@mantine/core'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/auth'

export default function Home() {
  const { user } = useAuthStore()
  const nav = useNavigate()

  return (
    <Container size="lg" py="lg">
      <Grid gutter="lg" align="stretch">
        
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Card radius="lg" p="lg" withBorder style={{ height: "100%" }}>
            <Title order={2} mb="sm">Welcome to MockAI Interview</Title>
            <Text c="dimmed" mb="md" size="sm">
              Practice technical interviews with AI. Answer real-world questions, 
              get objective feedback, and improve with tailored advice.
            </Text>
            <img
              src="https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200&auto=format&fit=crop"
              alt="Interview practice"
              style={{
                width: '100%',
                height: 200,   
                objectFit: 'cover',
                borderRadius: 12,
                marginBottom: 12
              }}
            />
            <Group>
              <Button size="sm" onClick={() => nav('/interview')}>Start Interview</Button>
              <Button size="sm" variant="default" component={Link} to="/signup">Create account</Button>
            </Group>
          </Card>
        </Grid.Col>

        
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Paper radius="lg" p="md" withBorder style={{ height: "100%" }}>
            <Group>
              <Avatar radius="xl" size="md">
                {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
              </Avatar>
              <div>
                <Title order={5} m={0}>{user?.name || 'Guest'}</Title>
                <Text size="xs" c="dimmed">
                  {user?.email || 'Sign in to personalize your experience'}
                </Text>
              </div>
            </Group>
            <Text size="sm" mt="sm">
              Ready to level up? Click “Start Interview” to pick a topic and difficulty.
            </Text>
          </Paper>
        </Grid.Col>
      </Grid>
    </Container>
  )
}
