import React from 'react';
import { CheckCircle, Train, Clock, MapPin, Phone } from 'lucide-react';

interface OrderSuccessProps {
  orderId: string;
  deliveryStation: string;
  estimatedDelivery: string;
  trainNumber: string;
  totalAmount: number;
  onNewOrder: () => void;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({
  orderId,
  deliveryStation,
  estimatedDelivery,
  trainNumber,
  totalAmount,
  onNewOrder
}) => {
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
      <div className="text-center mb-8">
        <CheckCircle className="h-20 w-20 text-green-500 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h2>
        <p className="text-gray-600">Your delicious meal is being prepared with care</p>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3">
            <div className="bg-orange-100 p-2 rounded-full">
              <Train className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Order ID</p>
              <p className="font-semibold text-gray-900">#{orderId}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-green-100 p-2 rounded-full">
              <MapPin className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Delivery Station</p>
              <p className="font-semibold text-gray-900">{deliveryStation}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-blue-100 p-2 rounded-full">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Estimated Delivery</p>
              <p className="font-semibold text-gray-900">{estimatedDelivery}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="bg-purple-100 p-2 rounded-full">
              <Train className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Train Number</p>
              <p className="font-semibold text-gray-900">{trainNumber}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-medium text-gray-900">Total Amount Paid</span>
          <span className="text-2xl font-bold text-green-600">₹{totalAmount}</span>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-3">
          <Phone className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-medium text-blue-900">Delivery Instructions</p>
            <ul className="text-sm text-blue-800 mt-2 space-y-1">
              <li>• Our delivery partner will call you 10 minutes before arrival</li>
              <li>• Please be ready at your coach and seat</li>
              <li>• Have your order ID ready for verification</li>
              <li>• Payment has been processed successfully</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={onNewOrder}
          className="flex-1 bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition duration-300"
        >
          Order Again
        </button>
        <button className="flex-1 bg-gray-200 text-gray-800 py-3 px-6 rounded-lg font-semibold hover:bg-gray-300 transition duration-300">
          Track Order
        </button>
      </div>
    </div>
  );
};