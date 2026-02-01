import { useSearchParams } from "react-router-dom";

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  /* READ */
  const getFilter = (key: string) => {
    const value = searchParams.get(key);
    return value ? value.split(",") : [];
  };

  /* APPLY / REMOVE */
  const handleSetFilter = (key: string, values: string[]) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);

      if (!values || values.length === 0) {
        params.delete(key);
      } else {
        params.set(key, values.join(","));
      }

      return params;
    });
  };

  const handleSetSingle = (key: string, value?: string) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", "1");

      if (!value) params.delete(key);
      else params.set(key, value);

      return params;
    });
  };

  /* API USE */
  // const apiPayload = Object.fromEntries(searchParams.entries());
  const apiPayload = Object.fromEntries(
    [...searchParams.entries()].map(([key, value]) => [
      key,
      value.includes(",") ? value.split(",") : value,
    ]),
  );

  console.log(apiPayload);

  return {
    getFilter,
    handleSetFilter,
    handleSetSingle,
    apiPayload,
  };
}
