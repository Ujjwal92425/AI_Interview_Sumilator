import { useNavigate, Link } from 'react-router-dom'
import { Group, Button, ActionIcon, Title, Box, useMantineColorScheme, Avatar, Menu } from '@mantine/core'
import { IconMoon, IconSun } from '@tabler/icons-react'
import { useAuthStore } from '../store/auth'

export default function AppHeader() {
  const { colorScheme, setColorScheme } = useMantineColorScheme()
  const { user, logout } = useAuthStore()
  const nav = useNavigate()

  const toggle = () => setColorScheme(colorScheme === 'dark' ? 'light' : 'dark')

  return (
    <Group justify="space-between" px="md" h="100%">
      <Link to="/" style={{ textDecoration: 'none' }}>
        <Title order={3}>MockAI • Interview Simulator</Title>
      </Link>

      <Group>
        <ActionIcon variant="default" onClick={toggle} title="Toggle color scheme">
          {colorScheme === 'dark' ? <IconSun size={18} /> : <IconMoon size={18} />}
        </ActionIcon>

        {user ? (
          <Menu shadow="md" width={220}>
            <Menu.Target>
              <Avatar variant="light" radius="xl" style={{ cursor: 'pointer' }}>
                {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'}
              </Avatar>
            </Menu.Target>
            <Menu.Dropdown>
              <Menu.Label>Signed in</Menu.Label>
              <Menu.Item>{user?.name || 'User'}</Menu.Item>
              <Menu.Item>{user?.email || '—'}</Menu.Item>
              <Menu.Divider />
              <Menu.Item color="red" onClick={() => { logout(); nav('/'); }}>
                Logout
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        ) : (
          <Group>
            <Button variant="default" onClick={() => nav('/login')}>Login</Button>
            <Button onClick={() => nav('/signup')}>Sign up</Button>
          </Group>
        )}
      </Group>
    </Group>
  )
}
