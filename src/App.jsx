import './App.css'
import { BrowserRouter as Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import MoviePage from './pages/MoviePage'
import SavedPages from './pages/SavedPage'


function App() {
  return (
    <>
     <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/movie/:id' element={<MoviePage/>}/>
          <Route path='/saved' element={<SavedPages/>}/>
        </Routes>
     </BrowserRouter>

    </>
  )
}

export default App