import { SquarePlus } from 'lucide-react';
import React from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../contexts/AppContext';


function AddAppBtn() {
    const {setActiveSidebar} = useAppContext();
  return (
    <Link to="applications/new" onClick={()=>{setActiveSidebar(true)}} className='w-48 bg-linear-to-br from-violet-500 to-primary text-lg flex items-center justify-center gap-2 text-surface text-center px-2 py-4 md:py-2 rounded-xl hover:bg-linear-120 shadow-sm hover:shadow-md shadow-primary/40'>
      New Application <SquarePlus />
    </Link>
  )
}

export default AddAppBtn;