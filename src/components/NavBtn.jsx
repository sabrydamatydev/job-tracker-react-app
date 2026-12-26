import React from 'react'
import { NavLink } from 'react-router-dom';
import { useAppContext } from '../contexts/AppContext';

function NavBtn({children, to}) {
  const {setActiveSidebar} = useAppContext();
  return (
        <NavLink onClick={() => {setActiveSidebar(ture)}} className={({isActive})=> `text-xl  hover:bg-bg w-full md:w-36 text-center  py-2 px-3 md:rounded-xl  ${isActive ? "text-primary  bg-bg": ""}`} to={to} >
          {children}
        </NavLink>
  )
}

export default NavBtn;
