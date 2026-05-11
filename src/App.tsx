import { Route, Routes } from 'react-router-dom'
import './App.css'
import { HomePage } from './pages/HomePage.tsx'
import NotFound from './pages/NotFound.tsx'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={ <HomePage /> } />
        <Route path="/*" element={ <NotFound /> } />
      </Routes>
    </>
  )
}

export default App
