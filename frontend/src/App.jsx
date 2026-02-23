import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./component/Layout";
import Dashboard from "./page/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Layout sebagai wrapper */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />

        </Route>
      </Routes>
    </Router>
  );
}