import { useState } from "react";
import SearchBar from "../components/SearchBar";
import Suggestions from "../components/Suggestions";
import Result from "../components/Result";

export default function Home() {
  const [query, setQuery] = useState("");
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query) return;

    setLoading(true);

    setTimeout(() => {
      setHasSearched(true);
      setLoading(false);
    }, 1000);
  };

  const resetSearch = () => {
    setQuery("");
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen bg-[#0b0b0b] text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 blur-[200px] opacity-20 top-[-100px]" />
      <div className="absolute w-[400px] h-[400px] bg-blue-500 blur-[200px] opacity-20 bottom-[-100px]" />

      {/* Container */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-20">

        {/* Header (only before search) */}
        {!hasSearched && (
          <div className="text-center mb-14 transition-all duration-500">
            <h1 className="text-5xl font-semibold mb-3 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Yantra AI
            </h1>

            <p className="text-gray-400 text-sm">
              Ask. Compare. Decide smarter.
            </p>
          </div>
        )}

        {/* Sticky Search */}
        <div className={`${hasSearched ? "sticky top-6 z-20 mb-10" : "mb-6"}`}>
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            loading={loading}
          />
        </div>

        {/* Suggestions */}
        {!hasSearched && <Suggestions setQuery={setQuery} />}

        {/* Result Section */}
        {hasSearched && (
          <div className="bg-[#0f0f0f] border border-gray-800 rounded-2xl p-6 shadow-xl space-y-6">

            {/* Top Bar */}
            <div className="flex justify-between items-center border-b border-gray-800 pb-3">
              <h2 className="text-sm text-gray-400">
                Showing results for:
                <span className="text-white ml-2 font-medium">{query}</span>
              </h2>

              <button
                onClick={resetSearch}
                className="text-xs text-gray-500 hover:text-white transition"
              >
                New Search
              </button>
            </div>

            {/* Result */}
            <Result />

          </div>
        )}

      </div>
    </div>
  );
}