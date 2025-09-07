import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AppShell } from '@mantine/core'
import AppHeader from './components/AppHeader'
import Home from './pages/Home'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import TakeInterview from './pages/interview/TakeInterview'
import Test from './pages/interview/Test'
import Analysis from './pages/interview/Analysis'
import ProtectedRoute from './components/ProtectedRoute'
import { useAuthStore } from './store/auth'

export default function App() {
  const { checkToken } = useAuthStore()
  const location = useLocation()

  useEffect(() => {
    checkToken()
  }, [checkToken])

  return (
    <AppShell header={{ height: 64 }}>
      <AppShell.Header>
        <AppHeader />
      </AppShell.Header>
      <AppShell.Main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/interview" element={<TakeInterview />} />
            <Route path="/test" element={<Test />} />
            <Route path="/analysis" element={<Analysis />} />
          </Route>
          <Route path="*" element={<Navigate to={location?.state?.from || '/'} />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  )
}
