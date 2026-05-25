import './App.css'
import Solver from './components/solver'
import Form from './components/form'
import { Route, Routes, BrowserRouter } from 'react-router-dom'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Form />} />
          <Route path='/solver' element={<Solver />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App