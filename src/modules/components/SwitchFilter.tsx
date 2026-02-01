import { Switch } from "antd";
import { useFilters } from "../hooks/useFilters";
import type { SwitchFilterConfig } from "../types/FilterType";

type Props = {
  filter: SwitchFilterConfig;
};

export function SwitchFilter({ filter }: Props) {
  const { handleSetSingle } = useFilters();

  return (
    <div className="flex justify-between items-center">
      <span className="font-semibold text-sm">{filter.label}</span>
      <Switch
        onChange={(v) =>
          handleSetSingle(filter.key, v ? "true" : undefined)
        }
      />
    </div>
  );
}
