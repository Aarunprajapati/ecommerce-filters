import { FILTERS } from "../api/FilterConfig";
import { FilterItem } from "./FilterItems";

export function FilterSidebar() {
  return (
    <aside className="w-65 bg-white p-4 border rounded-md space-y-6">
      <h2 className="font-bold text-lg">Filters</h2>

      {FILTERS.map((filter) => (
        <FilterItem key={filter.key} filter={filter} />
      ))}
    </aside>
  );
}
