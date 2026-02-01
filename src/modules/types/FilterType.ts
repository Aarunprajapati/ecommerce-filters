export interface BaseFilter {
  key: string;
  label: string;
}

export interface CheckboxFilterConfig extends BaseFilter {
  type: "checkbox";
  options: string[];
}

export interface RangeFilterConfig extends BaseFilter {
  type: "range";
  min: number;
  max: number;
}

export interface SwitchFilterConfig extends BaseFilter {
  type: "switch";
}

export type FilterConfig =
  | CheckboxFilterConfig
  | RangeFilterConfig
  | SwitchFilterConfig;

export const FilterType = {
  CHECKBOX: "checkbox",
  RANGE: "range",
  SWITCH: "switch",
} as const;

export type FilterType = (typeof FilterType)[keyof typeof FilterType];
