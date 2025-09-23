import { Route, Routes } from 'react-router-dom'
import './App.css'
import NavBar from './screens/navbar'
import UserList from './screens/users/list'
import UserForm from './screens/users/form'

function App() {

  return (
    <div className='min-h-screen bg-gray-100'>
      <NavBar />
      <div className='p-6'>
        <Routes>
          <Route path='/' element={<UserList />}></Route>
          <Route path='/users/new' element={<UserForm />}></Route>
        </Routes>
      </div>
    </div>
  )
}

export default App
