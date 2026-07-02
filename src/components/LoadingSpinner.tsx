import React from 'react';

const LoadingSpinner: React.FC<{ message?: string }> = ({ message = "Loading books..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="w-12 h-12 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>
      <p className="text-gray-500 font-medium animate-pulse">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
