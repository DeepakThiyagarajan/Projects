import React from 'react';
import { colorThemes } from '../types/theme';

interface ColorThemeSelectorProps {
  selectedTheme: keyof typeof colorThemes;
  onChange: (theme: keyof typeof colorThemes) => void;
}

const ColorThemeSelector: React.FC<ColorThemeSelectorProps> = ({ selectedTheme, onChange }) => {
  return (
    <div className="space-y-4">
      <label className="block text-lg font-medium text-gray-700">Choose Color Theme</label>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(Object.keys(colorThemes) as Array<keyof typeof colorThemes>).map((themeKey) => {
          const theme = colorThemes[themeKey];
          return (
            <button
              key={themeKey}
              onClick={() => onChange(themeKey)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedTheme === themeKey
                  ? 'border-blue-500 shadow-lg'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
              style={{ background: theme.background }}
            >
              <div className="space-y-2">
                <div className="text-sm font-medium" style={{ color: theme.heading }}>
                  {theme.name}
                </div>
                <div className="flex space-x-2">
                  <div
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: theme.primary }}
                  />
                  <div
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: theme.secondary }}
                  />
                  <div
                    className="w-6 h-6 rounded-full"
                    style={{ backgroundColor: theme.accent }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ColorThemeSelector;