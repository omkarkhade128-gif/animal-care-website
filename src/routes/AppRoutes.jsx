import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import ContentPage from "../pages/ContentPage";
import { pageContent } from "../data/siteData";
import Registration from "../pages/Registration";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      {Object.keys(pageContent).map((key) => (
        <Route
          key={key}
          path={`/${key}`}
          element={<ContentPage pageKey={key} />}
        />
      ))}
      <Route path="/shop" element={<Navigate to="/food" replace />} />
      <Route path="*" element={<ContentPage pageKey="about" />} />
      <Route path="/registration" element={<Registration />} />
    </Routes>
  );
}
