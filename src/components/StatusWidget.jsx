import React from 'react'
import { useAppContext } from '../contexts/AppContext';
import StatusChart from './StatusChart';

function StatusWidget() {
  const {statusCases} = useAppContext();
  return (
    <div className='mt-3 w-full bg-surface px-3 py-4 rounded-xl shadow-sm border border-muted/20 md:px-4 lg:w-[60%]'>
      <h1 className='text-2xl font-bold'>Aplications Status: </h1>
      <div className='w-full  flex flex-col gap-6 mt-3 py-3'>
        {statusCases.map((statusCase)=> (
          <StatusChart key={statusCase.case} label={statusCase.case} maxRange={statusCase.data.length } color={statusCase.chartColor} />
        ))}
      </div>
    </div>
  )
}

export default StatusWidget;
