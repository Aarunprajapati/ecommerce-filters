import { Checkbox } from "antd";
import { useFilters } from "../hooks/useFilters";
import type { CheckboxFilterConfig } from "../types/FilterType";

type Props = {
  filter: CheckboxFilterConfig;
};

export function CheckboxFilter({ filter }: Props) {
  const { getFilter, handleSetFilter } = useFilters();

  return (
    <div className="space-y-2">
      <p className="font-semibold text-sm">{filter.label}</p>
      <Checkbox.Group
        className="flex flex-col gap-2"
        value={getFilter(filter.key)}
        onChange={(v) => handleSetFilter(filter.key, v as string[])}
      >
        {filter.options.map((opt) => (
          <Checkbox key={opt} value={opt} >
            {opt}
          </Checkbox>
        ))}
      </Checkbox.Group>
    </div>
  );
}
