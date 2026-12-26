import React from "react";
import Search from "../components/Search";
import CategoriesFilter from "../components/CategoriesFilter";
import ApplicationCard from "../components/ApplicationCard";

function Applications() {


  return (
    <section className="w-full px-6 md:px-10 flex flex-col gap-6">
      <div>
        <h1 className="text-4xl font-semibold my-5  ">Applications</h1>
      </div>
      <Search />
      <CategoriesFilter />
      <ApplicationCard />
    </section>
  );
}

export default Applications;
