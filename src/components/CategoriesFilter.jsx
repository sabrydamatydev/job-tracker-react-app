import React from 'react'
import { useAppContext } from '../contexts/AppContext';

function CategoriesFilter() {
  const { statusCases, selectedStatus, setSelectedStatus } = useAppContext();
  const filters = [{ case: "all" }, ...statusCases];

  return (
    <div className='w-full py-3 px-2'>
      <ul className='w-full grid grid-cols-3 grid-rows-2 md:grid-cols-3 lg:flex items-center gap-2.5 md:gap-x-8 text-xl font-semibold'>
        {filters.map((filter) => (
            <button
              key={filter.case}
              type="button"
              aria-pressed={selectedStatus === (filter.case === "all" ? "" : filter.case)}
              onClick={() => setSelectedStatus(filter.case === "all" ? "" : filter.case)}
              className={`capitalize py-2 px-3 md:px-8 rounded-xl cursor-pointer shadow-md border-[0.5px] border-muted/20 hover:shadow-primary/20 hover:shadow-lg ${
                selectedStatus === (filter.case === "all" ? "" : filter.case)
                  ? "bg-primary/20"
                  : "bg-surface"
              }`}
            >
              {filter.case}
            </button>
        ))}
      </ul>
    </div>
  )
}

export default CategoriesFilter ;