import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import MaintenanceSkillPage from "./pages/MaintenanceSkillPage";
import BuildingPage from "./pages/BuildingPage";
import TenantPage from "./pages/TenantPage";
import CaretakerPage from "./pages/CaretakerPage";
import CaretakerDetailPage from "./pages/CaretakerDetailPage.jsx";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="maintenance-skills" element={<MaintenanceSkillPage />} />
        <Route path="buildings" element={<BuildingPage />} />
        <Route path="tenants" element={<TenantPage />} />
        <Route path="caretakers" element={<CaretakerPage />} />
        <Route path="caretakers/:id" element={<CaretakerDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App; 