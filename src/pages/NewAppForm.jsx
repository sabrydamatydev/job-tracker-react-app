import React, { useState } from "react";
import { useAppContext } from "../contexts/AppContext";
import { useNavigate, useNavigation } from "react-router-dom";

function NewAppForm() {
  const { setapplications } = useAppContext();
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [status, setStatus] = useState("wishlist");
  const [postLink, setPostLink] = useState("");
  const [dateApplied, setDateApllied] = useState("");
  const [followUpDate, setFollowUpDate] = useState("");
  const [applicationNotes, setApplicationNotes] = useState("");
  const navigation = useNavigation()
  const navigate = useNavigate()

  function handleCancel() {
    navigation.goBack()
  }

  function handleAddNewApplication() {
    const newApplication = {
      id: Math.random(),
      company: company,
      role: jobTitle,
      status: status, // wishlist | applied | interview | offer | rejected
      appliedAt: dateApplied,
      followUpAt: followUpDate,
      link: postLink,
      notes: applicationNotes,
    };
    setapplications((prev)=> [...prev, newApplication]);
    setCompany('')
    setApplicationNotes('')
    setDateApllied('')
    setFollowUpDate('')
    setJobTitle('')
    setPostLink('')
    setStatus('')
    setTimeout(()=>{
      navigate('/applications')
    }),2000
  }

  function StatusSelect({ setStatus }) {
    return (
      <>
        <label className="text-xl font-semibold" htmlFor="company">
          Status
        </label>
        <select
          type="text"
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
          }}
          className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 "
        >
          <option value="wishlist">Wishlist</option>
          <option value="applied">Applied</option>
          <option value="interview">Interview</option>
          <option value="offer">Offer</option>
          <option value="rejected">Rejected</option>
        </select>
      </>
    );
  }

  return (
    <section className="w-full px-4 py-3 md:h-screen flex items-center flex-col ">
      <div
        className="md:w-[80%] w-full mt-10 rounded-xl border border-muted/20 shadow-sm flex flex-col py-10
      px-8 bg-surface "
      >
        <h1 className="text-3xl font-bold">New Application</h1>
        <div className="w-full grid md:grid-cols-2 md:grid-rows-3 mt-6 gap-5">
          <div className="flex flex-col gap-2 p-2">
            <label className="text-xl font-semibold" htmlFor="company">
              Company *
            </label>
            <input
              required
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
              }}
              placeholder="e.g. Meta"
              type="text"
              className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 "
            />
          </div>
          <div className="flex flex-col gap-2 p-2">
            <label className="text-xl font-semibold" htmlFor="job-title">
              Job Title *
            </label>
            <input
              required
              value={jobTitle}
              onChange={(e) => {
                setJobTitle(e.target.value);
              }}
              placeholder="e.g. Frontend Developer"
              type="text"
              className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 "
            />
          </div>
          <div className="flex flex-col gap-2 p-2">
            <StatusSelect setStatus={setStatus} />
          </div>
          <div className="flex flex-col gap-2 p-2">
            <label className="text-xl font-semibold" htmlFor="link">
              Job post link
            </label>
            <input
            value={postLink}
            onChange={(e)=> {setPostLink(e.target.value)}}
              placeholder="https://"
              type="link"
              className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 "
            />
          </div>
          <div className="flex flex-col gap-2 p-2">
            <label className="text-xl font-semibold" htmlFor="date">
              Data applied
            </label>
            <input
            value={dateApplied}
            onChange={(e)=> setDateApllied(e.target.value)}
              placeholder="Date"
              type="date"
              className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 "
            />
          </div>
          <div className="flex flex-col gap-2 p-2">
            <label className="text-xl font-semibold" htmlFor="follow-up-date">
              Follow Up Date
            </label>
            <input
            value={followUpDate}
            onChange={(e)=> {setFollowUpDate(e.target.value)}}
              placeholder="Follow Up Date"
              type="date"
              className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 "
            />
          </div>
        </div>
        <div className="flex flex-col gap-2 p-2 w-full mt-6">
          <label className="text-xl font-semibold" htmlFor="company">
            Notes{" "}
          </label>
          <textarea
          value={applicationNotes}
          onChange={(e)=> {setApplicationNotes(e.target.value)}}
            placeholder="Any details about job..."
            type="text"
            className="w-full rounded-lg border border-muted/40 shadow-sm px-2 py-1 text-lg font-semibold ml-3 placeholder:text-lg placeholder:font-semibold outline-none ring-primary/40 ring-offset-3 focus:ring-2 focus:border-none transition-all delay-75 h-48 "
          />
        </div>
        <div className="w-full flex gap-6 p-2 mt-5 items-center">
          <button
          onClick={handleAddNewApplication}
          className="bg-primary text-surface py-3 px-4 text-lg font-semibold rounded-lg cursor-pointer hover:scale-110">
            Save Application
          </button>
          <button
            onClick={handleCancel}
            className=" py-3 px-4 text-lg font-semibold border border-muted/40 rounded-lg cursor-pointer"
          >
            Cancel 
          </button>
        </div>
      </div>
    </section>
  );
}

export default NewAppForm;
