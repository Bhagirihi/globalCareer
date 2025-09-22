export default function JobCard({ title, company }) {
  return (
    <div className="border p-4 rounded shadow">
      <h2 className="text-xl font-bold">{title}</h2>
      <p>{company}</p>
    </div>
  );
}