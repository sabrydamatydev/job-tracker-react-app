import { Search as SearchIcon } from "lucide-react";
import { useAppContext } from "../contexts/AppContext"

function Search() {
   const { searchQuery, setSearchQuery } = useAppContext();

  return (
    <div className="w-full py-3 px-2 flex items-center justify-center gap-2">
        <SearchIcon size={32} />
      <input
      className="w-full lg:w-[75%] mx-2 py-2 px-4 outline-none ring-primary/40 ring-offset-2 focus:ring-2 bg-surface border border-muted/20 text-sm md:text-lg font-semibold rounded-xl placeholder:text-sm md:placeholder:text-lg  "
       placeholder="Search by company name or role..."
       type="text" 
       value={searchQuery} 
       onChange={(e) => setSearchQuery(e.target.value)} />
    </div>
  )
}

export default Search
