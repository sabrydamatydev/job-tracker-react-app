import React from "react";
import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";  
const Logo = function Logo() {
  return (
    <Link to={"/"} className="flex min-w-48 items-center justify-center gap-2 cursor-pointer ">
      <Briefcase size={32} className="text-primary" />
      <span>Job Tracker</span>
    </Link>
  );
}

export default Logo;
