import React, { useContext } from 'react'
import NavBar from './components/NavBar'
import SideBar from './components/SideBar'
import Dashboard from './components/Dashboard'
import ThemeToggler from './components/ThemeToggler'
import { AuthContext } from './context/AuthContext'
import useWindowSize from './hooks/useWindowSize'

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
    <Dashboard />
   </section>
   <section>
    <ThemeToggler />
   </section>

   </>
  )
}
