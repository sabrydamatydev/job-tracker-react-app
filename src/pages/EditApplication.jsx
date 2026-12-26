import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../contexts/AppContext";

const emptyApplication = {
  company: "",
  role: "",
  status: "wishlist",
  link: "",
  appliedAt: "",
  followUpAt: "",
  notes: "",
};

function EditApplication() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { applications, setapplications } = useAppContext();
  const requestedIndex = location.state?.applicationIndex;
  const application =
    Number.isInteger(requestedIndex) &&
    String(applications[requestedIndex]?.id) === id
      ? applications[requestedIndex]
      : applications.find((item) => String(item.id) === id);
  const [formData, setFormData] = useState(() => {
    const savedApplication = { ...emptyApplication, ...application };
    return Object.fromEntries(
      Object.entries(savedApplication).map(([key, value]) => [
        key,
        value ?? "",
      ]),
    );
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const targetIndex =
      Number.isInteger(requestedIndex) &&
      String(applications[requestedIndex]?.id) === id
        ? requestedIndex
        : applications.findIndex((item) => String(item.id) === id);

    if (targetIndex === -1) {
      navigate("/applications");
      return;
    }

    setapplications((current) =>
      current.map((item, index) =>
        index === targetIndex ? { ...item, ...formData } : item,
      ),
    );
    navigate("/applications");
  }

  if (!application) {
    return (
      <section className="mx-auto w-full max-w-3xl px-6 py-10">
        <h1 className="text-3xl font-bold">Application not found</h1>
        <p className="mt-2 text-muted">
          This application may have been deleted.
        </p>
        <Link
          to="/applications"
          className="mt-5 inline-flex rounded-lg bg-primary px-4 py-2 font-semibold text-surface"
        >
          Back to applications
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full px-4 py-6 md:flex md:flex-col md:items-center">
      <form
        onSubmit={handleSubmit}
        className="mt-6 flex w-full flex-col rounded-xl border border-muted/20 bg-surface px-6 py-8 shadow-sm md:w-[80%] md:px-8 md:py-10"
      >
        <h1 className="text-3xl font-bold">Edit Application</h1>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="flex flex-col gap-2 p-2">
            <label htmlFor="company" className="text-lg font-semibold">
              Company *
            </label>
            <input
              id="company"
              name="company"
              required
              value={formData.company}
              onChange={handleChange}
              placeholder="e.g. Meta"
              className="w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex flex-col gap-2 p-2">
            <label htmlFor="role" className="text-lg font-semibold">
              Job Title *
            </label>
            <input
              id="role"
              name="role"
              required
              value={formData.role}
              onChange={handleChange}
              placeholder="e.g. Frontend Developer"
              className="w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex flex-col gap-2 p-2">
            <label htmlFor="status" className="text-lg font-semibold">
              Status
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
            >
              <option value="wishlist">Wishlist</option>
              <option value="applied">Applied</option>
              <option value="interview">Interview</option>
              <option value="offer">Offer</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="flex flex-col gap-2 p-2">
            <label htmlFor="link" className="text-lg font-semibold">
              Job post link
            </label>
            <input
              id="link"
              name="link"
              type="url"
              value={formData.link}
              onChange={handleChange}
              placeholder="https://"
              className="w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex flex-col gap-2 p-2">
            <label htmlFor="appliedAt" className="text-lg font-semibold">
              Date applied
            </label>
            <input
              id="appliedAt"
              name="appliedAt"
              type="date"
              value={formData.appliedAt}
              onChange={handleChange}
              className="w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>

          <div className="flex flex-col gap-2 p-2">
            <label htmlFor="followUpAt" className="text-lg font-semibold">
              Follow-up date
            </label>
            <input
              id="followUpAt"
              name="followUpAt"
              type="date"
              value={formData.followUpAt}
              onChange={handleChange}
              className="w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 p-2">
          <label htmlFor="notes" className="text-lg font-semibold">
            Notes
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any details about the job..."
            className="h-48 w-full rounded-lg border border-muted/40 px-3 py-2 text-lg outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-4 p-2">
          <button
            type="submit"
            className="rounded-lg bg-primary px-4 py-3 text-lg font-semibold text-surface"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => navigate("/applications")}
            className="rounded-lg border border-muted/40 px-4 py-3 text-lg font-semibold"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default EditApplication;
