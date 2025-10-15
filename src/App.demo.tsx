import CodeInputForm from './components/CodeInputForm'
import './App.css'

function App() {
  const handleCodeSuccess = () => {
    console.log('Код подтвержден успешно!')
    alert('Код подтвержден!')
  }

  const handleBackToLogin = () => {
    console.log('Возврат к форме входа')
  }

  return (
    <CodeInputForm 
      email="user@example.com"
      onSuccess={handleCodeSuccess}
      onBack={handleBackToLogin}
    />
  )
}

export default App
