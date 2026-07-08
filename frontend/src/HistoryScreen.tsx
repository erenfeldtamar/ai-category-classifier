import { useEffect, useState } from "react";
import { fetchHistory } from "./api";
import { Classification } from "./types";

export function HistoryScreen({ refreshKey }: { refreshKey: number }) {
  const [records, setRecords] = useState<Classification[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchHistory()
      .then(setRecords)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load history"));
  }, [refreshKey]);

  if (error) return <p className="error">{error}</p>;

  return (
    <table>
      <thead>
        <tr>
          <th>Text</th>
          <th>Category</th>
          <th>Confidence</th>
          <th>Created At</th>
        </tr>
      </thead>
      <tbody>
        {records.map((r) => (
          <tr key={r.id}>
            <td>{r.text}</td>
            <td>{r.category}</td>
            <td>{Math.round(r.confidence * 100)}%</td>
            <td>{new Date(r.createdAt).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
