import { Sparkles, TrendingUp, AlertCircle, Users } from 'lucide-react';

export function AIBriefing() {
  return (
    <div className="bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl shadow-lg p-6 text-white">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-6 h-6" />
        <h2 className="text-xl">AI Intelligence Briefing</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5" />
            <h3 className="font-medium">Incident Trends</h3>
          </div>
          <p className="text-sm text-white/90">
            Medical emergencies up 15% in past 2 hours. Traffic incidents concentrated on Highway 101.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-5 h-5" />
            <h3 className="font-medium">Priority Alert</h3>
          </div>
          <p className="text-sm text-white/90">
            Weather advisory: Heavy rain expected at 3 PM. Prepare for increased accident response.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-5 h-5" />
            <h3 className="font-medium">Resource Status</h3>
          </div>
          <p className="text-sm text-white/90">
            24 units available. 8 units deployed. Hospital capacity at 78%. Optimal distribution.
          </p>
        </div>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
        <h3 className="font-medium mb-2">Predictive Insights</h3>
        <ul className="space-y-2 text-sm text-white/90">
          <li className="flex items-start gap-2">
            <span className="text-yellow-300">•</span>
            <span>High probability of traffic congestion on Market St between 5-7 PM</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-300">•</span>
            <span>Recommended unit repositioning: Move Unit 7 to Mission District for optimal coverage</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-yellow-300">•</span>
            <span>Cardiac emergency pattern detected near Financial District - consider preventive measures</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
