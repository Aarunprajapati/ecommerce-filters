import type { FilterConfig } from "../types/FilterType";

export const FILTERS = [
  {
    key: "category",
    label: "Categories",
    type: "checkbox",
    options: ["Mobile Phones", "Tablet", "Laptop", "Accessories"],
  },
  {
    key: "brand",
    label: "Brand",
    type: "checkbox",
    options: ["Samsung", "Apple", "Xiaomi", "OnePlus"],
  },
  {
    key: "color",
    label: "Color",
    type: "checkbox",
    options: ["Black", "White", "Blue"],
  },
  {
    key: "price",
    label: "Price",
    type: "range",
    min: 3000,
    max: 70000,
  },
  {
    key: "ram",
    label: "RAM",
    type: "checkbox",
    options: ["4GB", "6GB", "8GB", "12GB"],
  },
  {
    key: "fastDelivery",
    label: "Fast delivery",
    type: "switch",
  },
] satisfies FilterConfig[];;