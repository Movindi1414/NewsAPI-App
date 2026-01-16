import React from 'react';
import { CheckCircle, XCircle, Info, X, AlertCircle } from 'lucide-react';

const Notification = ({ message, type, onClose }) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5" />;
      case 'error':
        return <XCircle className="w-5 h-5" />;
      case 'info':
        return <Info className="w-5 h-5" />;
      case 'warning':
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getStyles = () => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald-600',
          icon: 'text-white',
          text: 'text-white'
        };
      case 'error':
        return {
          bg: 'bg-red-600',
          icon: 'text-white',
          text: 'text-white'
        };
      case 'info':
        return {
          bg: 'bg-gradient-to-r from-emerald-600 to-teal-600',
          icon: 'text-white',
          text: 'text-white'
        };
      case 'warning':
        return {
          bg: 'bg-amber-600',
          icon: 'text-white',
          text: 'text-white'
        };
      default:
        return {
          bg: 'bg-gray-800',
          icon: 'text-white',
          text: 'text-white'
        };
    }
  };

  const styles = getStyles();

  return (
    <div className={`fixed top-24 right-6 z-50 animate-slide-in ${styles.bg} ${styles.text} pl-4 pr-3 py-3 rounded-xl shadow-2xl flex items-center gap-3 min-w-[320px] max-w-md`}>
      <div className={`flex-shrink-0 ${styles.icon}`}>
        {getIcon()}
      </div>
      <p className="font-medium text-sm flex-1 leading-snug">{message}</p>
      <button 
        onClick={onClose}
        className="flex-shrink-0 hover:bg-white/20 p-1.5 rounded-lg transition-all"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Notification;