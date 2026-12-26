import React from "react";
import { useAppContext } from "../contexts/AppContext";
import { Edit, Trash } from "lucide-react";
import { useNavigate } from "react-router-dom";

function ApplicationCard() {
  const { filteredApplications, setapplications, applications } =
    useAppContext();
  const navigate = useNavigate();

  function handleDeleteApplication(id) {
    const newApplications = applications.filter(
      (application) => application.id != id,
    );
    setapplications(newApplications);
  }
  return (
    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
      {filteredApplications.length > 0 ? (
        filteredApplications.map((application, index) => (
          <article
            key={`${application.id}-${index}`}
            className="rounded-xl border border-muted/20 bg-surface p-4 shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{application.company}</h2>
                <p className="text-muted">{application.role}</p>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-sm capitalize text-primary">
                {application.status}
              </span>
            </div>
            <div className="mt-4 text-sm text-muted w-full flex items-center justify-between">
              Applied {application.appliedAt}
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  aria-label={`Edit ${application.company} application`}
                  onClick={() =>
                    navigate(`/applications/${application.id}/edit`, {
                      state: {
                        applicationIndex: applications.indexOf(application),
                      },
                    })
                  }
                  className="hover:bg-zinc-400/40 cursor-pointer p-2 rounded-lg"
                >
                  <Edit />
                </button>
              <button
                type="button"
                aria-label={`Delete ${application.company} application`}
                onClick={() => handleDeleteApplication(application.id)}
                className=" hover:bg-red-200/60 cursor-pointer p-2 rounded-lg"
                >
                <Trash className="text-red-500/60" />
              </button>

                </div>
            </div>
          </article>
        ))
      ) : (
        <p className="col-span-full rounded-xl border border-muted/20 bg-surface p-6 text-center text-muted">
          No applications match your search and category.
        </p>
      )}

    </div>
  );
}

export default ApplicationCard;
