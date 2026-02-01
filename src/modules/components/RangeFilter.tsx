import { Slider } from "antd";
import { useFilters } from "../hooks/useFilters";
import type { RangeFilterConfig } from "../types/FilterType";

type Props = {
  filter: RangeFilterConfig;
};

export function RangeFilter({ filter }: Props) {
  const { handleSetSingle } = useFilters();

  return (
    <div>
      <p className="font-semibold text-sm mb-3">{filter.label}</p>

      <Slider
        range
        min={filter.min}
        max={filter.max}
        onChangeComplete={(val) =>
          handleSetSingle(filter.key, (val as number[]).join("_"))
        }
      />
    </div>
  );
}
