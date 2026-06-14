import { useState } from 'react';
import { Bell, MapPin, Clock, TrendingUp, AlertTriangle, Activity, Flame, Shield, Car } from 'lucide-react';
import { EmergencyCard } from './EmergencyCard';
import { AIBriefing } from './AIBriefing';
import { NavigationBar } from './NavigationBar';

const mockEmergencies = [
  {
    id: '1',
    type: 'Medical',
    priority: 'critical',
    title: 'Cardiac Emergency',
    location: '124 Market St, San Francisco',
    time: '2 min ago',
    distance: '0.3 mi',
    details: 'Male, 65, chest pain, unconscious',
    aiSummary: 'Critical cardiac event. Patient unconscious. AED requested. Backup ambulance dispatched.',
    tags: ['Unconscious', 'Cardiac'],
    icon: Activity,
    color: 'red'
  },
  {
    id: '2',
    type: 'Fire',
    priority: 'high',
    title: 'Structure Fire',
    location: '789 Oak Avenue, San Francisco',
    time: '5 min ago',
    distance: '1.2 mi',
    details: 'Residential building, smoke visible, possible trapped occupants',
    aiSummary: 'Multi-family residence. Heavy smoke reported. 2 units already on scene. Possible victims on 3rd floor.',
    tags: ['Smoke', 'Trapped'],
    icon: Flame,
    color: 'orange'
  },
  {
    id: '3',
    type: 'Accident',
    priority: 'medium',
    title: 'Vehicle Collision',
    location: 'Highway 101 & Mission St',
    time: '8 min ago',
    distance: '2.1 mi',
    details: '2-car collision, injuries reported',
    aiSummary: 'Two-vehicle collision. Minor injuries. Traffic backup forming. One lane blocked.',
    tags: ['Injury', 'Traffic'],
    icon: Car,
    color: 'yellow'
  },
  {
    id: '4',
    type: 'Women Safety',
    priority: 'high',
    title: 'Assault in Progress',
    location: 'Golden Gate Park West',
    time: '3 min ago',
    distance: '0.8 mi',
    details: 'Reported assault, caller requested immediate assistance',
    aiSummary: 'Active assault reported. Caller hiding. Last known position shared. Units en route.',
    tags: ['Active', 'Urgent'],
    icon: Shield,
    color: 'purple'
  }
];

export function Dashboard() {
  const [selectedPriority, setSelectedPriority] = useState<string>('all');

  const filteredEmergencies = selectedPriority === 'all'
    ? mockEmergencies
    : mockEmergencies.filter(e => e.priority === selectedPriority);

  return (
    <div className="min-h-screen bg-[#f5f6f8]">
      <NavigationBar />

      <div className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl text-[#1a2332]">Responder Dashboard</h1>
            <p className="text-[#717182] mt-1">San Francisco Central District</p>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow relative">
              <Bell className="w-5 h-5 text-[#1a2332]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm flex items-center gap-2">
              <Activity className="w-4 h-4 text-green-500" />
              <span className="text-sm">On Duty</span>
            </div>
          </div>
        </div>

        <AIBriefing />

        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl text-[#1a2332]">Active Incidents</h2>

            <div className="flex gap-2">
              <button
                onClick={() => setSelectedPriority('all')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedPriority === 'all'
                    ? 'bg-[#1a2332] text-white'
                    : 'bg-gray-100 text-[#717182] hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedPriority('critical')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedPriority === 'critical'
                    ? 'bg-red-500 text-white'
                    : 'bg-gray-100 text-[#717182] hover:bg-gray-200'
                }`}
              >
                Critical
              </button>
              <button
                onClick={() => setSelectedPriority('high')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedPriority === 'high'
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-[#717182] hover:bg-gray-200'
                }`}
              >
                High
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEmergencies.map((emergency) => (
              <EmergencyCard key={emergency.id} emergency={emergency} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-blue-100 rounded-xl">
                <TrendingUp className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-[#717182]">Response Time</p>
                <p className="text-2xl text-[#1a2332]">3.2 min</p>
              </div>
            </div>
            <p className="text-xs text-green-600">↓ 12% from last week</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-red-100 rounded-xl">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-[#717182]">Active Cases</p>
                <p className="text-2xl text-[#1a2332]">12</p>
              </div>
            </div>
            <p className="text-xs text-[#717182]">4 critical priority</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-green-100 rounded-xl">
                <Clock className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-[#717182]">On Shift</p>
                <p className="text-2xl text-[#1a2332]">2h 34m</p>
              </div>
            </div>
            <p className="text-xs text-[#717182]">5h 26m remaining</p>
          </div>
        </div>
      </div>
    </div>
  );
}
