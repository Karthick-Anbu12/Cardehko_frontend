import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Homepage from './Components/Homepage'
import Home from './Components/Home'
import Form from './Components/Form'
function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage />}>
          <Route index element={<Home />} />
          <Route path="form" element={<Form />}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
