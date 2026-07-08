import { useState } from "react";
import { classify } from "./api";
import { Classification } from "./types";

export function ClassifyScreen({ onClassified }: { onClassified: (c: Classification) => void }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Classification | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleClassify = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const classification = await classify(text);
      setResult(classification);
      onClassified(classification);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <textarea
        rows={8}
        placeholder="הדבק כאן טקסט לסיווג..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleClassify} disabled={loading || !text.trim()}>
        {loading ? "מסווג..." : "Classify"}
      </button>

      {error && <p className="error">{error}</p>}

      {result && (
        <div className="result">
          <p>Category: {result.category}</p>
          <p>Confidence: {Math.round(result.confidence * 100)}%</p>
        </div>
      )}
    </div>
  );
}
