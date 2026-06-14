import { MapPin, Clock, Navigation, ChevronRight } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface EmergencyCardProps {
  emergency: {
    id: string;
    type: string;
    priority: string;
    title: string;
    location: string;
    time: string;
    distance: string;
    details: string;
    aiSummary: string;
    tags: string[];
    icon: LucideIcon;
    color: string;
  };
}

export function EmergencyCard({ emergency }: EmergencyCardProps) {
  const priorityColors = {
    critical: 'bg-red-500',
    high: 'bg-orange-500',
    medium: 'bg-yellow-500',
    low: 'bg-blue-500'
  };

  const Icon = emergency.icon;

  return (
    <div className="bg-[#f8f9fa] rounded-xl p-5 hover:shadow-lg transition-all cursor-pointer border-l-4 border-transparent hover:border-l-4 hover:border-blue-500">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${
            emergency.color === 'red' ? 'bg-red-100' :
            emergency.color === 'orange' ? 'bg-orange-100' :
            emergency.color === 'yellow' ? 'bg-yellow-100' :
            emergency.color === 'purple' ? 'bg-purple-100' :
            'bg-blue-100'
          }`}>
            <Icon className={`w-5 h-5 ${
              emergency.color === 'red' ? 'text-red-600' :
              emergency.color === 'orange' ? 'text-orange-600' :
              emergency.color === 'yellow' ? 'text-yellow-600' :
              emergency.color === 'purple' ? 'text-purple-600' :
              'text-blue-600'
            }`} />
          </div>
          <div>
            <h3 className="text-[#1a2332] font-medium">{emergency.title}</h3>
            <p className="text-sm text-[#717182]">{emergency.type}</p>
          </div>
        </div>

        <span className={`px-3 py-1 rounded-full text-xs text-white ${
          priorityColors[emergency.priority as keyof typeof priorityColors]
        }`}>
          {emergency.priority.toUpperCase()}
        </span>
      </div>

      <div className="bg-blue-50 rounded-lg p-3 mb-3">
        <p className="text-sm text-[#1a2332] mb-2">
          <span className="font-medium">AI Summary:</span> {emergency.aiSummary}
        </p>
      </div>

      <p className="text-sm text-[#4a5568] mb-3">{emergency.details}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {emergency.tags.map((tag) => (
          <span key={tag} className="px-3 py-1 bg-white rounded-full text-xs text-[#1a2332] border border-gray-200">
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 text-[#717182]">
            <MapPin className="w-4 h-4" />
            <span>{emergency.distance}</span>
          </div>
          <div className="flex items-center gap-1 text-[#717182]">
            <Clock className="w-4 h-4" />
            <span>{emergency.time}</span>
          </div>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 bg-[#1a2332] text-white rounded-lg hover:bg-[#2a3342] transition-colors">
          <Navigation className="w-4 h-4" />
          <span>Navigate</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div className="mt-3 pt-3 border-t border-gray-200">
        <p className="text-xs text-[#717182]">
          <MapPin className="w-3 h-3 inline mr-1" />
          {emergency.location}
        </p>
      </div>
    </div>
  );
}
