import React from 'react';
import { X, Check, Globe } from 'lucide-react';
import { FB_LANGUAGES, FbLanguage } from '../../utils/cookieUtils';

interface LanguageModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeLanguage: FbLanguage;
  onSelectLanguage: (lang: FbLanguage) => void;
  onShowToast: (title: string, message?: string) => void;
}

export const LanguageModal: React.FC<LanguageModalProps> = ({
  isOpen,
  onClose,
  activeLanguage,
  onSelectLanguage,
  onShowToast,
}) => {
  if (!isOpen) return null;

  const handleSelect = (lang: FbLanguage) => {
    onSelectLanguage(lang);
    onShowToast('Language Changed', `Switched to ${lang.name} (${lang.nativeName})`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4 animate-in fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Facebook Language Selection Modal"
    >
      <div className="bg-[#1c222d] border border-gray-700 text-gray-100 rounded-lg w-full max-w-md shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-4 py-3 bg-[#161a23] border-b border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-[#1976d2]" />
            <h3 className="text-sm sm:text-base font-bold tracking-wide text-white uppercase">
              SELECT FACEBOOK LANGUAGE
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-white p-1 rounded hover:bg-gray-800 cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-3 space-y-1.5 overflow-y-auto max-h-[60vh]">
          {FB_LANGUAGES.map((lang) => {
            const isSelected = activeLanguage.code === lang.code;
            return (
              <button
                key={lang.code}
                type="button"
                onClick={() => handleSelect(lang)}
                className={`w-full p-2.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-blue-950/70 border-blue-500 text-white shadow-xs'
                    : 'bg-[#121620] border-gray-800 hover:bg-[#1a202c] text-gray-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div className="text-left">
                    <div className="font-bold text-xs sm:text-sm text-gray-100">{lang.name}</div>
                    <div className="text-[11px] text-gray-400 font-sans">{lang.nativeName}</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-gray-500 bg-gray-900/80 px-1.5 py-0.5 rounded">
                    {lang.code}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-blue-400" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="px-4 py-3 bg-[#161a23] border-t border-gray-700 flex items-center justify-between text-xs text-gray-400">
          <span>Updates locale cookie & URL parameters</span>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded font-medium cursor-pointer"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
