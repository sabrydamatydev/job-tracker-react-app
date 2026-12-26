import React from 'react'
import NavBtn from './NavBtn';
import { X } from 'lucide-react';
import Logo from './Logo';
import AddAppBtn from './AddAppBtn';
import { useAppContext } from '../contexts/AppContext';
function Sidebar() {
    const {activeSidebar,setActiveSidebar} = useAppContext()
  return (
    <div className=' absolute flex  items-start  top-0.5 left-0.5  md:hidden w-full h-screen bg-zinc-200/20 backdrop-blur-sm'>
        <button onClick={()=>{setActiveSidebar((p)=> p = !activeSidebar)}} className=' absolute left-3 top-3'>
            <X size={32} className='text-red-500' />
        </button>
      <div className='w-[60%] h-screen  absolute right-0.5 flex flex-col items-center justify-around bg-bg  p-3 '>
        <Logo />
        <div className='flex flex-col w-full items-center justify-center gap-3'>
            <NavBtn to="/">
            Dashboard
        </NavBtn>
        <NavBtn to="/applications">
            Applications
        </NavBtn>
        </div>
        <AddAppBtn />
      </div>
    </div>
  )
}


export default Sidebar; 
