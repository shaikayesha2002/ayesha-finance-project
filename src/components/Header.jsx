import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";

export default function Header() {
  const { salary, setSalary } = useFinance();

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(salary);

  const startEdit = () => {
    setDraft(salary);
    setEditing(true);
  };

  const save = () => {
    const parsed = Number(draft);

    if (!Number.isNaN(parsed) && parsed >= 0) {
      setSalary(parsed);
    }

    setEditing(false);
  };

  const cancel = () => {
    setDraft(salary);
    setEditing(false);
  };

  return (
    <header className="app-header">
      <div>
        <h1 className="app-title">Ayesha Finance</h1>
        <p className="app-subtitle">
          Your money, organized beautifully.
        </p>

        <nav className="nav-menu">
  <NavLink
    to="/dashboard"
    className={({ isActive }) =>
      isActive ? "nav-link active" : "nav-link"
    }
  >
    🏠 Dashboard
  </NavLink>

  <NavLink
    to="/bills"
    className={({ isActive }) =>
      isActive ? "nav-link active" : "nav-link"
    }
  >
    💳 Bills
  </NavLink>

  <NavLink
    to="/expenses"
    className={({ isActive }) =>
      isActive ? "nav-link active" : "nav-link"
    }
  >
    💸 Expenses
  </NavLink>

  <NavLink
    to="/goals"
    className={({ isActive }) =>
      isActive ? "nav-link active" : "nav-link"
    }
  >
    🎯 Goals
  </NavLink>

  <NavLink
    to="/settings"
    className={({ isActive }) =>
      isActive ? "nav-link active" : "nav-link"
    }
  >
    ⚙️ Settings
  </NavLink>
</nav>
      </div>

      <div className="salary-editor">
        {editing ? (
          <div className="salary-edit-row">
            <input
              type="number"
              className="salary-input"
              value={draft}
              min="0"
              onChange={(e) => setDraft(e.target.value)}
              autoFocus
            />

            <button
              className="btn btn-primary btn-small"
              onClick={save}
            >
              Save
            </button>

            <button
              className="btn btn-ghost btn-small"
              onClick={cancel}
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            className="btn btn-secondary"
            onClick={startEdit}
          >
            Edit Salary
          </button>
        )}
      </div>
    </header>
  );
}