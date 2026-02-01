import { FilterType, type FilterConfig } from "../types/FilterType";
import { CheckboxFilter } from "./CheckBoxFilter";
import { RangeFilter } from "./RangeFilter";
import { SwitchFilter } from "./SwitchFilter";

type Props = {
  filter: FilterConfig;
};

export function FilterItem({ filter }: Props) {
  switch (filter.type) {
    case FilterType.CHECKBOX:
      return <CheckboxFilter filter={filter} />;

    case FilterType.RANGE:
      return <RangeFilter filter={filter} />;

    case FilterType.SWITCH:
      return <SwitchFilter filter={filter} />;

    default:
      return null;
  }
}
