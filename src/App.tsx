import { Routes, Route, Navigate } from 'react-router-dom'
import LoginForm from './components/LoginForm'
import CodeInputForm from './components/CodeInputForm'
import Dashboard from './components/Dashboard/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <Routes>
      {/* Публичные маршруты */}
      <Route path="/login" element={<LoginForm />} />
      
      {/* Защищенные маршруты */}
      <Route path="/verify-code" element={
        <ProtectedRoute>
          <CodeInputForm />
        </ProtectedRoute>
      } />
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <Dashboard />
        </ProtectedRoute>
      } />
      
      {/* Редирект по умолчанию */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* 404 - редирект на логин */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
