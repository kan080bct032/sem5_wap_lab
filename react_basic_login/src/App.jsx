import Login from './Login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { First } from './First'
import Second from './Second'
import { List } from './List'
import StudentCRUD from './StudentCRUD'

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/first" element={<First />} />
          <Route path="/second" element={<Second />} />
          <Route path="/list" element={<List />} />
          <Route path="/students" element={<StudentCRUD />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
