import { useFinance } from "../context/FinanceContext";

export default function Settings() {
  const { resetAllData, exportCSV } = useFinance();

  return (
    <section className="card section-card">
      <h2>⚙️ Settings</h2>

      <p style={{ marginBottom: "20px" }}>
        Manage your finance data.
      </p>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <button
          className="btn btn-danger"
          onClick={resetAllData}
        >
          🗑️ Reset All Data
        </button>

        <button
          className="btn btn-primary"
          onClick={exportCSV}
        >
          📤 Export CSV
        </button>
      </div>
    </section>
  );
}