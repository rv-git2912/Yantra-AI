import { Star, CheckCircle } from "lucide-react";

export default function Result() {
  return (
    <div className="space-y-8">

      {/* Top Picks */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Top Picks</h2>

        <div className="space-y-4">

          <div className="bg-[#111] border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">iPhone 13</h3>
              <span className="flex items-center text-yellow-400 text-sm gap-1">
                <Star size={14} /> 4.8
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Best camera • Smooth performance • Long-term support
            </p>
          </div>

          <div className="bg-[#111] border border-gray-800 rounded-xl p-6 hover:border-gray-600 transition">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium">Samsung S21</h3>
              <span className="flex items-center text-yellow-400 text-sm gap-1">
                <Star size={14} /> 4.6
              </span>
            </div>
            <p className="text-sm text-gray-400">
              Best display • Good battery • Value for money
            </p>
          </div>

        </div>
      </div>

      {/* Comparison */}
      <div className="bg-[#111] border border-gray-800 rounded-xl p-6">
        <h3 className="font-medium mb-3">Quick Comparison</h3>

        <ul className="text-sm text-gray-400 space-y-2">
          <li>• iPhone: Better camera & long-term updates</li>
          <li>• Samsung: Better display & price value</li>
        </ul>
      </div>

      {/* Recommendation */}
      <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-[1px] rounded-xl">
        <div className="bg-[#0b0b0b] rounded-xl p-6">

          <div className="flex items-center gap-2 mb-2">
            <CheckCircle size={18} className="text-green-400" />
            <h3 className="font-medium">Final Recommendation</h3>
          </div>

          <p className="text-sm text-gray-300 leading-relaxed">
            Go with <span className="text-white font-medium">iPhone 13</span> if
            camera quality and long-term usage matter. Choose Samsung if you want
            better display at a lower price.
          </p>

        </div>
      </div>

    </div>
  );
}