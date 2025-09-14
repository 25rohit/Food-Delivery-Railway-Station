import React from 'react';
import { ShoppingCart, Minus, Plus, Trash2, Clock, MapPin } from 'lucide-react';
import { FoodItem } from '../types';

interface CartItem {
  food: FoodItem;
  quantity: number;
}

interface CartProps {
  items: CartItem[];
  onQuantityChange: (foodId: string, quantity: number) => void;
  onCheckout: () => void;
  deliveryStation?: string;
  estimatedDelivery?: string;
}

export const Cart: React.FC<CartProps> = ({
  items,
  onQuantityChange,
  onCheckout,
  deliveryStation,
  estimatedDelivery
}) => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce((sum, item) => sum + (item.food.price * item.quantity), 0);
  const deliveryFee = totalPrice > 200 ? 0 : 25;
  const finalTotal = totalPrice + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center mb-4">
          <ShoppingCart className="h-6 w-6 text-gray-400 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Your Cart</h3>
        </div>
        <div className="text-center py-8">
          <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Your cart is empty</p>
          <p className="text-sm text-gray-400 mt-1">Add some delicious items to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          <ShoppingCart className="h-6 w-6 text-orange-500 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Your Cart</h3>
        </div>
        <span className="bg-orange-100 text-orange-800 px-2 py-1 rounded-full text-sm font-medium">
          {totalItems} items
        </span>
      </div>

      {deliveryStation && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
          <div className="flex items-center text-green-800">
            <MapPin className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Delivering to: {deliveryStation}</span>
          </div>
          {estimatedDelivery && (
            <div className="flex items-center text-green-700 mt-1">
              <Clock className="h-4 w-4 mr-2" />
              <span className="text-sm">Estimated arrival: {estimatedDelivery}</span>
            </div>
          )}
        </div>
      )}

      <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
        {items.map((item) => (
          <div key={item.food.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <img
              src={item.food.image}
              alt={item.food.name}
              className="w-16 h-16 object-cover rounded-md"
            />
            <div className="flex-1">
              <h4 className="font-medium text-gray-900">{item.food.name}</h4>
              <p className="text-sm text-gray-600">₹{item.food.price} each</p>
              <div className="flex items-center space-x-1 mt-1">
                {item.food.isVeg && (
                  <span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-xs">VEG</span>
                )}
                <span className="text-xs text-gray-500">{item.food.spiceLevel}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-2 bg-white rounded-lg p-1">
                <button
                  onClick={() => onQuantityChange(item.food.id, Math.max(0, item.quantity - 1))}
                  className="p-1 hover:bg-gray-100 rounded transition duration-200"
                >
                  <Minus className="h-4 w-4 text-gray-600" />
                </button>
                <span className="font-medium text-gray-900 min-w-[2rem] text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => onQuantityChange(item.food.id, item.quantity + 1)}
                  className="p-1 hover:bg-gray-100 rounded transition duration-200"
                >
                  <Plus className="h-4 w-4 text-gray-600" />
                </button>
              </div>
              <span className="font-semibold text-gray-900 min-w-[4rem] text-right">
                ₹{item.food.price * item.quantity}
              </span>
              {/* ✅ Trash button to remove item */}
              <button
                onClick={() => onQuantityChange(item.food.id, 0)}
                className="p-1 hover:bg-red-100 rounded transition duration-200"
              >
                <Trash2 className="h-5 w-5 text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">₹{totalPrice}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">
              Delivery Fee {totalPrice > 200 && <span className="text-green-600">(Free!)</span>}
            </span>
            <span className="font-medium">₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between text-lg font-semibold pt-2 border-t">
            <span>Total</span>
            <span className="text-orange-600">₹{finalTotal}</span>
          </div>
        </div>

        <button
          onClick={onCheckout}
          disabled={!deliveryStation}
          className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {deliveryStation ? 'Place Order' : 'Set Journey Details First'}
        </button>

        {totalPrice <= 200 && (
          <p className="text-sm text-gray-500 mt-2 text-center">
            Add ₹{200 - totalPrice} more for free delivery!
          </p>
        )}
      </div>
    </div>
  );
};
