import React from 'react';
import { Train, Shield, MapPin } from 'lucide-react';

interface HeaderProps {
  currentStation?: string;
  trainNumber?: string;
}

export const Header: React.FC<HeaderProps> = ({ currentStation, trainNumber }) => {
  return (
    <header className="bg-gradient-to-r from-orange-500 via-white to-green-500 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="bg-navy-blue rounded-full p-2">
              <Train className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">RailFood Express</h1>
              <p className="text-sm text-gray-600">Safe & Fresh Food Delivery</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-gray-700">
              <Shield className="h-5 w-5 text-green-600" />
              <span className="text-sm font-medium">FSSAI Certified</span>
            </div>
            
            {currentStation && (
              <div className="flex items-center space-x-2 text-gray-700">
                <MapPin className="h-5 w-5 text-orange-500" />
                <div className="text-right">
                  <div className="text-sm font-medium">{currentStation}</div>
                  {trainNumber && (
                    <div className="text-xs text-gray-500">Train: {trainNumber}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};