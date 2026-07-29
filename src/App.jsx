import { FinanceProvider } from "./context/FinanceContext";
import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Bills from "./components/Bills";
import Expenses from "./components/Expenses";
import Goals from "./components/Goals";
import Settings from "./pages/Settings";

import "./App.css";

export default function App() {
  return (
    <FinanceProvider>
      <Header />

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/bills" element={<Bills />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </FinanceProvider>
  );
}