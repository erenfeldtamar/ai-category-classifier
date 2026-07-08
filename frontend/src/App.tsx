import { useState } from "react";
import { ClassifyScreen } from "./ClassifyScreen";
import { HistoryScreen } from "./HistoryScreen";

type Screen = "classify" | "history";

export function App() {
  const [screen, setScreen] = useState<Screen>("classify");
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="app">
      <h1>AI Category Classifier</h1>

      <nav>
        <button onClick={() => setScreen("classify")} disabled={screen === "classify"}>
          Classify
        </button>
        <button onClick={() => setScreen("history")} disabled={screen === "history"}>
          History
        </button>
      </nav>

      {screen === "classify" ? (
        <ClassifyScreen onClassified={() => setRefreshKey((k) => k + 1)} />
      ) : (
        <HistoryScreen refreshKey={refreshKey} />
      )}
    </div>
  );
}
