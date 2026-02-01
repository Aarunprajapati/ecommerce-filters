import { FilterSidebar } from "../components/FilterSidebar";

const ProductsPage = () => {
  return (
    <div className="flex">
      <FilterSidebar />
      <div className="flex-1 p-6">Products grid</div>
    </div>
  );
};

export default ProductsPage;
