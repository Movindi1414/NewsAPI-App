import React from 'react';
import { Newspaper, Moon, Sun, BookmarkCheck, Settings } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode, savedCount, onSavedClick, onSettingsClick }) => {
  return (
    <nav className={`sticky top-0 z-40 backdrop-blur-xl border-b transition-all duration-300 ${
      darkMode 
        ? 'bg-gray-950/90 border-emerald-900/20' 
        : 'bg-white/90 border-gray-200'
    } shadow-sm`}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section - Professional */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={`absolute inset-0 blur-lg ${darkMode ? 'bg-emerald-500/20' : 'bg-emerald-400/20'} rounded-lg`}></div>
              <div className={`relative p-2 rounded-lg ${
                darkMode 
                  ? 'bg-gradient-to-br from-emerald-600 to-teal-700' 
                  : 'bg-gradient-to-br from-emerald-600 to-green-700'
              }`}>
                <Newspaper className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <h1 className={`text-3xl font-bold tracking-tight ${
                darkMode 
                  ? 'bg-gradient-to-r from-emerald-400 via-white to-teal-400 bg-clip-text text-transparent'
                  : 'bg-gradient-to-r from-emerald-700 via-green-700 to-teal-700 bg-clip-text text-transparent'
              }`}>
                NewsSphere
              </h1>
              <p className={`text-xs font-medium tracking-wide ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
                BREAKING NEWS & UPDATES
              </p>
            </div>
          </div>

          {/* Action Buttons - Professional */}
          <div className="flex items-center gap-2">
            {/* Saved Articles Button */}
            <button
              onClick={onSavedClick}
              className={`relative p-2.5 rounded-lg transition-all ${
                darkMode 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-emerald-400' 
                  : 'hover:bg-emerald-50 text-gray-600 hover:text-emerald-600'
              }`}
              title="Saved Articles"
            >
              <BookmarkCheck className="w-5 h-5" />
              {savedCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {savedCount > 99 ? '99+' : savedCount}
                </span>
              )}
            </button>

            {/* Settings Button */}
            <button
              onClick={onSettingsClick}
              className={`p-2.5 rounded-lg transition-all ${
                darkMode 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-emerald-400' 
                  : 'hover:bg-emerald-50 text-gray-600 hover:text-emerald-600'
              }`}
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* Divider */}
            <div className={`w-px h-6 mx-1 ${darkMode ? 'bg-gray-800' : 'bg-gray-300'}`}></div>

            {/* Dark Mode Toggle - Professional */}
            <button
              onClick={toggleDarkMode}
              className={`p-2.5 rounded-lg transition-all ${
                darkMode 
                  ? 'bg-emerald-600/10 text-emerald-400 hover:bg-emerald-600/20' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {darkMode ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;