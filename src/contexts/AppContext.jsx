import { createContext, useContext, useMemo, useState, useEffect } from "react";

const AppContext = createContext();
const initState = [
  {
    id: "uuid",
    company: "Sigma",
    role: "Frontend Developer",
    status: "applied", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uuid",
    company: "Sigma",
    role: "Frontend Developer",
    status: "applied", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uuid",
    company: "Sigma",
    role: "Frontend Developer",
    status: "wishlist", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uuid",
    company: "Sigma",
    role: "Frontend Developer",
    status: "wishlist", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uxid",
    company: "Acme",
    role: "React Developer",
    status: "offer", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uzid",
    company: "HexSoft",
    role: "Software Developer",
    status: "rejected", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uzid",
    company: "HexSoft",
    role: "Software Developer",
    status: "rejected", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
  {
    id: "uzid",
    company: "HexSoft",
    role: "Software Developer",
    status: "rejected", // wishlist | applied | interview | offer | rejected
    appliedAt: "2026-12-17",
    followUpAt: "2026-12-24",
    link: "",
    notes: "",
  },
];
const STORAGE_KEY = "applications";

function AppProvider({ children }) {

    const [applications, setapplications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initState;
    } catch {
      return initState;
    }
  });
  const [activeSidebar, setActiveSidebar] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const statusCases = [
    {
      case: "wishlist",
      data: applications.filter(
        (statusCase) => statusCase.status === "wishlist",
      ),
      chartColor: "#967bdc",
    },
    {
      case: "applied",
      data: applications.filter(
        (statusCase) => statusCase.status === "applied",
      ),
      chartColor: "#f8ba43",
    },
    {
      case: "interview",
      data: applications.filter(
        (statusCase) => statusCase.status === "interview",
      ),
      chartColor: "#4b89dc",
    },
    {
      case: "offer",
      data: applications.filter((statusCase) => statusCase.status === "offer"),
      chartColor: "#36bc9b",
    },
    {
      case: "rejected",
      data: applications.filter(
        (statusCase) => statusCase.status === "rejected",
      ),
      chartColor: "#d94555",
    },
  ];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
    } catch {
    }
  }, [applications]);

  console.log(applications.length)

  const filteredApplications = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return applications.filter((application) => {
      const matchesStatus =
        !selectedStatus || application.status === selectedStatus;
      const matchesQuery =
        !normalizedQuery ||
        application.company.toLowerCase().includes(normalizedQuery) ||
        application.role.toLowerCase().includes(normalizedQuery);

      return matchesStatus && matchesQuery;
    });
  }, [applications, searchQuery, selectedStatus]);

  return (
    <AppContext.Provider
      value={{
        applications,
        setapplications,
        activeSidebar,
        setActiveSidebar,
        statusCases,
        searchQuery,
        setSearchQuery,
        selectedStatus,
        setSelectedStatus,
        filteredApplications,
        setapplications,
        applications
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("The context used out of provider");
  }
  return context;
}

export { AppProvider, useAppContext };
