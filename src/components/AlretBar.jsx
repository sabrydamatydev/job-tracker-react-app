import { Bell } from 'lucide-react'
import React from 'react'

function AlretBar() {
  return (
    <div className='w-full py-2 pl-5 text-xl mt-2.5 bg-amber-400/40 text-orange-400 flex font-semibold gap-2 items-center justify-baseline rounded-xl '>
      <Bell size={32} />
      <span>
        You have 2 overdue follow-ups
      </span>
    </div>
  )
}

export default AlretBar
