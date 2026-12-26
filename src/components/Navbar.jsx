import { MenuIcon, } from "lucide-react";
import React from "react";
import NavBtn from "./NavBtn";
import { useAppContext } from "../contexts/AppContext";
import Sidebar from "./Sidebar";
import Logo from './Logo'
import AddAppBtn from "./AddAppBtn";

function Navbar() {
  const {activeSidebar, setActiveSidebar} = useAppContext();
  return (
    <nav className="bg-surface w-full flex items-center shadow-sm  md:flex-row justify-between md:justify-start py-2 px-3 text-3xl font-semibold">
      <Logo />
      <div className="hidden md:flex w-full p-1 ml-4 items-center justify-between">
<div className="flex items-center justify-center gap-4">
          <NavBtn to="/" >
          Dashboard
        </NavBtn>
          <NavBtn to="/applications" >
          Applications
        </NavBtn>
</div>
<AddAppBtn />
      </div>
      <button onClick={()=>{setActiveSidebar((p)=> p = !activeSidebar)}} className="md:hidden">
        <MenuIcon size={32} />
      </button>
      { activeSidebar || <Sidebar />}
    </nav>
  );
}

export default Navbar;
