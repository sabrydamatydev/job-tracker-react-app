import React from "react";
import StatisticsCard from "./StatisticsCard";
import { useAppContext } from "../contexts/AppContext";

function StatisticsBar() {
  const { statusCases } = useAppContext();

  const AppsStaticts = statusCases.filter(
    (appStatus) =>
      appStatus.case === "interview" ||
      appStatus.case === "rejected" ||
      appStatus.case === "offer",
  );

  const [interviews, offers, rejected] = AppsStaticts;
  const totalApps =
    interviews.data.length + offers.data.length + rejected.data.length;

  return (
    <div className=" w-full grid grid-cols-2 grid-rows-2 gap-3 lg:flex lg:items-center justify-between lg:flex-row  md:grid  md:grid-cols-2 md:grid-rows-2  lg:gap-4  md:gap-3  ">
      <StatisticsCard title="Total" count={totalApps} />
      <StatisticsCard title="Interviews" count={interviews.data.length} />
      <StatisticsCard title="Offers" count={offers.data.length} />
      <StatisticsCard title="Rejected" count={rejected.data.length} />
    </div>
  );
}

export default StatisticsBar;
