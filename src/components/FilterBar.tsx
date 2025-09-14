import React from 'react';
import { Filter } from 'lucide-react';
import { categories, cuisines } from '../data/foodItems';

interface FilterBarProps {
  selectedCategory: string;
  selectedCuisine: string;
  spiceFilter: string;
  dietFilter: string;
  onCategoryChange: (category: string) => void;
  onCuisineChange: (cuisine: string) => void;
  onSpiceFilterChange: (spice: string) => void;
  onDietFilterChange: (diet: string) => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategory,
  selectedCuisine,
  spiceFilter,
  dietFilter,
  onCategoryChange,
  onCuisineChange,
  onSpiceFilterChange,
  onDietFilterChange
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center mb-4">
        <Filter className="h-5 w-5 text-gray-600 mr-2" />
        <h3 className="text-lg font-semibold text-gray-900">Filter & Sort</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Cuisine</label>
          <select
            value={selectedCuisine}
            onChange={(e) => onCuisineChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            {cuisines.map(cuisine => (
              <option key={cuisine} value={cuisine}>{cuisine}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Spice Level</label>
          <select
            value={spiceFilter}
            onChange={(e) => onSpiceFilterChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="All">All Spice Levels</option>
            <option value="Mild">Mild</option>
            <option value="Medium">Medium</option>
            <option value="Hot">Hot</option>
            <option value="Extra Hot">Extra Hot</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Diet Preference</label>
          <select
            value={dietFilter}
            onChange={(e) => onDietFilterChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="All">All Items</option>
            <option value="Veg">Vegetarian Only</option>
            <option value="Jain">Jain Food Only</option>
            <option value="Non-Veg">Non-Vegetarian</option>
          </select>
        </div>
      </div>
    </div>
  );
};