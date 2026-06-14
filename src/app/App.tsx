import { useState } from 'react';
import { Bell, MapPin, Flame, Activity, Shield, Car, Map, Home, Phone, Navigation, Sparkles, Send, Mic } from 'lucide-react';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [responderType, setResponderType] = useState<'Medical' | 'Fire' | 'Police' | 'All'>('All');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'ai'>('dashboard');
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', text: 'Hello! I\'m your AI assistant. I can help analyze emergencies, suggest response strategies, and provide real-time insights. How can I assist you?' }
  ]);

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-[#1a2332] flex items-center justify-center p-6">
        <div className="max-w-md w-full space-y-6">
          <div className="text-center">
            <h1 className="text-5xl text-white mb-2">AI-ERS</h1>
            <p className="text-gray-400">Emergency Response System</p>
          </div>

          <div className="bg-white/10 rounded-xl p-6 space-y-4">
            <div>
              <label className="text-white text-sm mb-2 block">Select Responder Type</label>
              <select
                value={responderType}
                onChange={(e) => setResponderType(e.target.value as any)}
                className="w-full bg-white text-[#1a2332] py-3 px-4 rounded-lg"
              >
                <option value="Medical">Medical / EMS</option>
                <option value="Fire">Fire Department</option>
                <option value="Police">Police</option>
                <option value="All">All Emergencies</option>
              </select>
            </div>

            <button
              onClick={() => setIsLoggedIn(true)}
              className="w-full bg-white text-[#1a2332] py-4 px-6 rounded-xl hover:bg-gray-100"
            >
              Login as {responderType} Responder
            </button>
          </div>
        </div>
      </div>
    );
  }

  const allEmergencies = [
    {
      id: 1,
      type: 'Medical',
      location: '124 Market St',
      time: '2 min ago',
      timestamp: '2026-05-11 13:28:00',
      icon: Activity,
      bg: 'bg-red-100',
      text: 'text-red-600',
      message: 'Male, 65 years old, chest pain, unconscious. Bystander performing CPR.',
      aiSummary: 'Cardiac emergency. Patient unconscious. AED needed.',
      priority: 'CRITICAL',
      confidence: 95,
      reports: 3,
      latitude: 37.7749,
      longitude: -122.4194
    },
    {
      id: 2,
      type: 'Fire',
      location: '789 Oak Ave',
      time: '5 min ago',
      timestamp: '2026-05-11 13:25:00',
      icon: Flame,
      bg: 'bg-orange-100',
      text: 'text-orange-600',
      message: 'Residential building fire, heavy smoke visible from 3rd floor windows.',
      aiSummary: 'Structure fire. 2 units on scene. Possible occupants on 3rd floor.',
      priority: 'HIGH',
      confidence: 88,
      reports: 5,
      latitude: 37.7699,
      longitude: -122.4312
    },
    {
      id: 3,
      type: 'Accident',
      location: 'Highway 101',
      time: '8 min ago',
      timestamp: '2026-05-11 13:22:00',
      icon: Car,
      bg: 'bg-yellow-100',
      text: 'text-yellow-600',
      message: 'Two-vehicle collision, one vehicle overturned, minor injuries reported.',
      aiSummary: 'Two-vehicle collision. Minor injuries. One lane blocked.',
      priority: 'MEDIUM',
      confidence: 72,
      reports: 2,
      latitude: 37.7849,
      longitude: -122.4094
    },
    {
      id: 4,
      type: 'Police',
      location: 'Golden Gate Park',
      time: '3 min ago',
      timestamp: '2026-05-11 13:27:00',
      icon: Shield,
      bg: 'bg-purple-100',
      text: 'text-purple-600',
      message: 'Physical assault in progress, victim requesting immediate help.',
      aiSummary: 'Active assault. Caller in hiding. Location shared. Units en route.',
      priority: 'HIGH',
      confidence: 91,
      reports: 1,
      latitude: 37.7694,
      longitude: -122.4862
    },
  ];

  const emergencies = responderType === 'All'
    ? allEmergencies
    : allEmergencies.filter(e => e.type === responderType);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    setChatMessages([...chatMessages,
      { role: 'user', text: message },
      { role: 'ai', text: 'Based on current incident data, I recommend prioritizing the cardiac emergency at 124 Market St. The patient requires immediate AED deployment. I\'ve calculated the fastest route avoiding current traffic. ETA: 3.5 minutes.' }
    ]);
    setMessage('');
  };

  const places = [
    { id: 1, name: 'SF General Hospital', type: 'Hospital', distance: '0.5 mi', phone: '415-206-8000', icon: Activity, bg: 'bg-red-100', text: 'text-red-600' },
    { id: 2, name: 'Central Police Station', type: 'Police', distance: '0.3 mi', phone: '415-315-2400', icon: Shield, bg: 'bg-blue-100', text: 'text-blue-600' },
    { id: 3, name: 'Fire Station 1', type: 'Fire Station', distance: '0.8 mi', phone: '415-558-3200', icon: Flame, bg: 'bg-orange-100', text: 'text-orange-600' },
    { id: 4, name: 'UCSF Medical Center', type: 'Hospital', distance: '1.2 mi', phone: '415-476-1000', icon: Activity, bg: 'bg-red-100', text: 'text-red-600' },
    { id: 5, name: 'Mission Police Station', type: 'Police', distance: '1.5 mi', phone: '415-558-5400', icon: Shield, bg: 'bg-blue-100', text: 'text-blue-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between p-4">
            <h1 className="text-2xl">AI-ERS</h1>
            <Bell className="w-6 h-6" />
          </div>

          <div className="flex border-t">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex-1 py-3 flex items-center justify-center gap-2 ${
                activeTab === 'dashboard'
                  ? 'border-b-2 border-black'
                  : 'text-gray-500'
              }`}
            >
              <Home className="w-5 h-5" />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-3 flex items-center justify-center gap-2 ${
                activeTab === 'ai'
                  ? 'border-b-2 border-black'
                  : 'text-gray-500'
              }`}
            >
              <Sparkles className="w-5 h-5" />
              AI Assistant
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {activeTab === 'dashboard' ? (
          <>
            <div className="bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-xl p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-6 h-6" />
                  <h2 className="text-xl">AI Briefing</h2>
                </div>
                <div className="bg-white/20 px-3 py-1 rounded-lg text-sm">
                  {responderType} Responder
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <p>• {emergencies.length} active emergencies detected</p>
                <p>• Average response time: 3.2 min (↓12% from yesterday)</p>
                <p>• Weather alert: Heavy rain expected at 3 PM - prepare for accidents</p>
              </div>
            </div>

            <div>
              <h2 className="text-xl mb-4">Emergency Reports</h2>
              {emergencies.length === 0 ? (
                <div className="bg-white rounded-xl p-8 text-center">
                  <p className="text-gray-500">No {responderType} emergencies at this time</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {emergencies.map((emergency) => {
                    const Icon = emergency.icon;
                    return (
                      <div key={emergency.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                        <div className="bg-gray-200 h-40 relative flex items-center justify-center">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-green-100"></div>
                          <div className="relative z-10 text-center">
                            <MapPin className="w-8 h-8 mx-auto mb-2 text-red-600" />
                            <p className="text-sm font-medium text-gray-700">{emergency.location}</p>
                            <p className="text-xs text-gray-500">Lat: {emergency.latitude}, Lng: {emergency.longitude}</p>
                          </div>
                          <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full ${
                            emergency.priority === 'CRITICAL' ? 'bg-red-500' :
                            emergency.priority === 'HIGH' ? 'bg-orange-500' :
                            'bg-yellow-500'
                          } animate-pulse`}></div>
                        </div>

                        <div className="p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`p-2 rounded-lg ${emergency.bg}`}>
                                <Icon className={`w-5 h-5 ${emergency.text}`} />
                              </div>
                              <div>
                                <h3 className="font-medium">{emergency.type}</h3>
                                <p className="text-sm text-gray-500">{emergency.time}</p>
                              </div>
                            </div>
                            <div className={`px-3 py-1 rounded-full text-sm font-medium ${
                              emergency.confidence >= 90 ? 'bg-green-100 text-green-700' :
                              emergency.confidence >= 70 ? 'bg-orange-100 text-orange-700' :
                              'bg-red-100 text-red-700'
                            }`}>
                              {emergency.confidence}%
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <p className="text-gray-500">Timestamp</p>
                              <p className="font-medium">{emergency.timestamp}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Reports Merged</p>
                              <p className="font-medium">{emergency.reports}</p>
                            </div>
                          </div>

                          <div>
                            <p className="text-gray-500 text-sm mb-1">Message</p>
                            <p className="text-sm">{emergency.message}</p>
                          </div>

                          <div className="grid grid-cols-2 gap-3 text-sm">
                            <div>
                              <p className="text-gray-500">Latitude</p>
                              <p className="font-mono text-xs">{emergency.latitude}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Longitude</p>
                              <p className="font-mono text-xs">{emergency.longitude}</p>
                            </div>
                          </div>

                          <button className="w-full px-4 py-2 bg-black text-white rounded-lg">
                            Navigate
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        ) : activeTab === 'ai' ? (
          <>
            <div className="bg-gradient-to-br from-purple-500 to-purple-700 text-white rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-6 h-6" />
                <h2 className="text-xl">AI Emergency Assistant</h2>
              </div>
              <p className="text-sm text-white/90">Ask me about emergencies, get route suggestions, risk analysis, or resource recommendations.</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-medium mb-4">Quick AI Insights</h3>
              <div className="space-y-3">
                <div className="bg-blue-50 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm mb-1">Predictive Analysis</h4>
                      <p className="text-sm text-gray-700">High probability of traffic congestion on Market St between 5-7 PM. Recommend alternative routes via Mission St.</p>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm mb-1">Resource Optimization</h4>
                      <p className="text-sm text-gray-700">Current unit distribution is optimal. Hospital capacity at 78%. SF General has shortest wait time (12 min).</p>
                    </div>
                  </div>
                </div>

                <div className="bg-orange-50 rounded-lg p-4">
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-5 h-5 text-orange-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-sm mb-1">Risk Assessment</h4>
                      <p className="text-sm text-gray-700">Cardiac emergency pattern detected near Financial District. Increased vigilance recommended during business hours.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm flex flex-col h-[400px]">
              <div className="border-b p-4">
                <h3 className="font-medium">Chat with AI Assistant</h3>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-xl p-3 ${
                      msg.role === 'user'
                        ? 'bg-black text-white'
                        : 'bg-blue-50 text-gray-800'
                    }`}>
                      {msg.role === 'ai' && <Sparkles className="w-4 h-4 inline mr-1 mb-1" />}
                      <span className="text-sm">{msg.text}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t p-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask AI for help..."
                    className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200">
                    <Mic className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleSendMessage}
                    className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}