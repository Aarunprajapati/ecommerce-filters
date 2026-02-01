import { Route, Routes } from "react-router-dom";
import ProductsPage from "./modules/pages/ProductsPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<ProductsPage />} />
    </Routes>
  );
};

export default App;
