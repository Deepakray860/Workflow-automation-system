export default function EmptyState({ message = "No data found" }) {
  return <div style={{ padding: 24, textAlign: "center" }}>{message}</div>;
}