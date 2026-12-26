import React from 'react'

function StatusChart({maxRange, color, label}) {
  return (
    <div className='flex justify-between w-full items-center px-3 text-xl font-semibold'>
        <p className=' capitalize w-32'>{label}: </p>
      <div className='w-full flex items-center justify-baseline ml-10'>
        <div className={`min-w-2 max-w-[85%] w-[${maxRange}] h-4 rounded-4xl transition-all duration-300`} style={{width:`${maxRange * 15}% `, backgroundColor: color,}}>
        </div>
            <span className='ml-2'>{maxRange}</span>
      </div>
    </div>
  )
}

export default StatusChart;