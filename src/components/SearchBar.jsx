export default function SearchBar({ query, setQuery, onSearch, loading }) {
  return (
    <div className="w-full bg-[#111] border border-gray-800 rounded-2xl p-3 flex items-center shadow-lg mb-6">

      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSearch()}
        placeholder="Best laptop under 70k?"
        className="flex-1 bg-transparent outline-none px-4 text-sm text-gray-200"
      />

      <button
        onClick={onSearch}
        className="bg-gradient-to-r from-purple-500 to-blue-500 px-5 py-2 rounded-xl text-sm font-medium hover:opacity-90 transition"
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

    </div>
  );
}