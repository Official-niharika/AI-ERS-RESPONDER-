import { Home, Map, MessageSquare, Settings, LogOut } from 'lucide-react';

export function NavigationBar() {
  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#1a2332] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">AE</span>
              </div>
              <span className="text-xl text-[#1a2332] font-semibold">AI-ERS</span>
            </div>

            <nav className="hidden md:flex items-center gap-1">
              <button className="px-4 py-2 bg-[#1a2332] text-white rounded-lg flex items-center gap-2">
                <Home className="w-4 h-4" />
                <span>Dashboard</span>
              </button>
              <button className="px-4 py-2 text-[#717182] hover:bg-gray-100 rounded-lg flex items-center gap-2">
                <Map className="w-4 h-4" />
                <span>Map View</span>
              </button>
              <button className="px-4 py-2 text-[#717182] hover:bg-gray-100 rounded-lg flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>Communications</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-[#717182] hover:bg-gray-100 rounded-lg">
              <Settings className="w-5 h-5" />
            </button>
            <button className="p-2 text-[#717182] hover:bg-gray-100 rounded-lg">
              <LogOut className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 ml-2">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-medium">JD</span>
              </div>
              <div className="hidden md:block">
                <p className="text-sm text-[#1a2332] font-medium">Officer Jane Doe</p>
                <p className="text-xs text-[#717182]">Badge #2457</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:hidden bg-white border-t border-gray-200">
        <div className="flex items-center justify-around py-2">
          <button className="p-3 text-[#1a2332]">
            <Home className="w-5 h-5" />
          </button>
          <button className="p-3 text-[#717182]">
            <Map className="w-5 h-5" />
          </button>
          <button className="p-3 text-[#717182]">
            <MessageSquare className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
