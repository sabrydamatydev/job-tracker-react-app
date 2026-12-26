import React from "react";

function StatisticsCard({ title, count }) {
  return (
    <div className="bg-surface w-full  md:h-40 flex flex-col justify-around shadow-sm rounded-xl border border-muted/20 ">
      <h1 className="text-2xl pl-4 py-1 font-semibold mt-1">{title}</h1>
      <p className="text-4xl w-full mt-2 pl-6 md:pl-8 mb-5 md:mb-10 font-bold ">{count}</p>
    </div>
  );
}

export default StatisticsCard;
