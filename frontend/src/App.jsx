import { useState } from 'react'
import './App.css'
import SignupComponent from './Components/Signup/SignupComponent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SignupComponent />
    </>
  )
}

export default App
