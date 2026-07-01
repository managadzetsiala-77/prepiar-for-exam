import React, { useContext } from 'react'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import Dashboard from './pages/Dashboard'
import ThemeToggler from './components/ThemeToggler'
import { AuthContext } from './context/AuthContext'
import useWindowSize from './hooks/useWindowSize'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import ItemDetails from './pages/ItemDetails'
import TodoApp from './components/TodoApp'
import Contact from './pages/Contact'


export default function App() {

const  {
  isLoggedIn,
  login,
  logout,
} = useContext(AuthContext)
// console.log(isLoggedIn);
const windowSize = useWindowSize()
console.log(windowSize);


  return (
   <>
   <header className='px-30 py-20 bg-gray-300'>
    <NavBar />
    <button onClick={login} className=' mr-10'>Login</button>
    <button onClick={logout}  >Logout</button>
   </header>
   <aside className='p-4 bg-amber-50 w-[20%] h-80 rounded'>
    <SideBar />
   </aside>
   <section>
    <ThemeToggler />
   </section>
<Routes>
  <Route path='/' element={<Home />}/>
  <Route path='/about' element={<About />} />
  <Route path='/dashboard' element={<Dashboard />}/>
  <Route path='/contact' element={<Contact/>}/>
<Route path="/dashboard/item/:itemId" element={<ItemDetails />} /></Routes>

<TodoApp />

   </>
  )
}
