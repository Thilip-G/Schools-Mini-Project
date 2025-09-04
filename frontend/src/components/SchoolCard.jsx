export default function SchoolCard({ school }) {
  return (
    <div className="border p-4 rounded shadow">
      <img
        src={`http://localhost:5000/uploads/schoolImages/${school.image}`}
        alt={school.name}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-xl font-bold mt-2">{school.name}</h2>
      <p>{school.address}</p>
      <p className="text-gray-500">{school.city}</p>
    </div>
  );
}
