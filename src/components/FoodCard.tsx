import React from 'react';
import { Plus, Minus, Shield, Clock, Flame } from 'lucide-react';
import { FoodItem } from '../types';

interface FoodCardProps {
  food: FoodItem;
  quantity: number;
  onQuantityChange: (foodId: string, quantity: number) => void;
}

export const FoodCard: React.FC<FoodCardProps> = ({ food, quantity, onQuantityChange }) => {
  const getSpiceLevelColor = (level: string) => {
    switch (level) {
      case 'Mild': return 'text-green-600';
      case 'Medium': return 'text-yellow-600';
      case 'Hot': return 'text-orange-600';
      case 'Extra Hot': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getSpiceLevelIcons = (level: string) => {
    const count = level === 'Mild' ? 1 : level === 'Medium' ? 2 : level === 'Hot' ? 3 : 4;
    return Array(count).fill(0).map((_, i) => (
      <Flame key={i} className={`h-3 w-3 ${getSpiceLevelColor(level)}`} />
    ));
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative">
        <img
          src={food.image}
          alt={food.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-2 left-2 flex space-x-1">
          {food.isVeg && (
            <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              VEG
            </span>
          )}
          {food.isJain && (
            <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-xs font-medium">
              JAIN
            </span>
          )}
        </div>
        <div className="absolute top-2 right-2 flex items-center bg-white rounded-full px-2 py-1">
          <Shield className="h-4 w-4 text-green-600 mr-1" />
          <span className="text-sm font-medium text-green-600">{food.safetyRating}</span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900">{food.name}</h3>
          <span className="text-xl font-bold text-orange-600">₹{food.price}</span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{food.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">{food.preparationTime} min</span>
          </div>
          <div className="flex items-center space-x-1">
            {getSpiceLevelIcons(food.spiceLevel)}
            <span className={`text-sm font-medium ${getSpiceLevelColor(food.spiceLevel)}`}>
              {food.spiceLevel}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {food.tastes.slice(0, 3).map((taste, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs"
            >
              {taste}
            </span>
          ))}
          {food.tastes.length > 3 && (
            <span className="text-xs text-gray-500">+{food.tastes.length - 3} more</span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{food.cuisine}</span> • <span>{food.category}</span>
          </div>
          
          {quantity === 0 ? (
            <button
              onClick={() => onQuantityChange(food.id, 1)}
              className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition duration-200 flex items-center"
            >
              <Plus className="h-4 w-4 mr-1" />
              Add
            </button>
          ) : (
            <div className="flex items-center space-x-3 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => onQuantityChange(food.id, Math.max(0, quantity - 1))}
                className="p-1 hover:bg-white rounded transition duration-200"
              >
                <Minus className="h-4 w-4 text-gray-600" />
              </button>
              <span className="font-medium text-gray-900 min-w-[2rem] text-center">{quantity}</span>
              <button
                onClick={() => onQuantityChange(food.id, quantity + 1)}
                className="p-1 hover:bg-white rounded transition duration-200"
              >
                <Plus className="h-4 w-4 text-gray-600" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};