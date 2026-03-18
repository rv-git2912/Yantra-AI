export default function Suggestions({ setQuery }) {
  const items = [
    "Best phone under 30k",
    "iPhone vs Samsung",
    "Laptop for coding",
  ];

  return (
    <div className="flex flex-wrap gap-3 justify-center mb-6">

      {items.map((item, i) => (
        <span
          key={i}
          onClick={() => setQuery(item)}
          className="px-4 py-2 bg-[#111] border border-gray-800 rounded-full text-xs text-gray-400 hover:text-white cursor-pointer transition"
        >
          {item}
        </span>
      ))}

    </div>
  );
}