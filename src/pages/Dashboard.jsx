import React from 'react'
import StatisticsBar from '../components/StatisticsBar';
import AlretBar from '../components/AlretBar';
import StutesWidget from '../components/StatusWidget';

function Dashboard() {
  return (
    <section className='w-full px-6 md:px-10 flex flex-col gap-6'>
      <div className='w-full '>
        <h1 className='text-4xl font-semibold my-5  '>Dashboard</h1>
      </div>
      <StatisticsBar />
      <AlretBar />
      <StutesWidget />
    </section>
  )
}

export default Dashboard;
