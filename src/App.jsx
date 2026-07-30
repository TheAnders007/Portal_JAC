import { useState } from 'react'
import Splash from './Screens/Splash'
import { Routes, Route } from 'react-router-dom'
import Login from './Screens/Login'
import TelaInicialAluno from './Screens/TelaInicialAluno'
import Ranking from './Screens/Ranking'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path="/" element={<Splash/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      <Route path="/alunos" element={<TelaInicialAluno/>}></Route>
      <Route path="/ranking" element={<Ranking/>}></Route>
    </Routes>
      
    </>
  )
}

export default App
