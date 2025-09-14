import { useState } from "react";
import { Train, MapPin, Clock, Users } from "lucide-react";
import { indianStations } from "../data/stations";
import type { Station } from "../types";

interface TrainInfoProps {
  onTrainInfoUpdate: (info: {
    trainNumber: string;
    currentStation: string;
    nextStation: string;
    coachNumber: string;
    seatNumber: string;
    estimatedArrival: string;
  }) => void;
}

export const TrainInfo: React.FC<TrainInfoProps> = ({ onTrainInfoUpdate }) => {
  const [trainNumber, setTrainNumber] = useState("");
  const [currentStationId, setCurrentStationId] = useState("");
  const [nextStationId, setNextStationId] = useState("");
  const [coachNumber, setCoachNumber] = useState("");
  const [seatNumber, setSeatNumber] = useState("");
  const [estimatedArrival, setEstimatedArrival] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const currentStation = indianStations.find(
      (s: Station) => s.id === currentStationId
    );
    const nextStation = indianStations.find(
      (s: Station) => s.id === nextStationId
    );

    if (!trainNumber || !currentStation || !nextStation || !coachNumber || !seatNumber || !estimatedArrival) {
      alert("Please fill all fields!");
      return;
    }

    onTrainInfoUpdate({
      trainNumber,
      currentStation: currentStation.name,
      nextStation: nextStation.name,
      coachNumber,
      seatNumber,
      estimatedArrival,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex items-center mb-4">
        <Train className="h-6 w-6 text-orange-500 mr-2" />
        <h2 className="text-xl font-semibold text-gray-900">
          Enter Your Journey Details
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      >
        {/* Train Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Train Number
          </label>
          <input
            type="text"
            value={trainNumber}
            onChange={(e) => setTrainNumber(e.target.value)}
            placeholder="e.g., 12001"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
        </div>

        {/* Current Station */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <MapPin className="h-4 w-4 text-orange-500" /> Current Station
          </label>
          <select
            value={currentStationId}
            onChange={(e) => setCurrentStationId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          >
            <option value="">Select Current Station</option>
            {indianStations.map((station: Station) => (
              <option key={station.id} value={station.id}>
                {station.name} ({station.code})
              </option>
            ))}
          </select>
        </div>

        {/* Next Station */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <MapPin className="h-4 w-4 text-green-600" /> Next Station (Delivery)
          </label>
          <select
            value={nextStationId}
            onChange={(e) => setNextStationId(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          >
            <option value="">Select Delivery Station</option>
            {indianStations
              .filter(
                (station: Station) =>
                  station.id !== currentStationId && station.deliveryAvailable
              )
              .map((station: Station) => (
                <option key={station.id} value={station.id}>
                  {station.name} ({station.code})
                </option>
              ))}
          </select>
        </div>

        {/* Coach Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <Users className="h-4 w-4 text-blue-500" /> Coach Number
          </label>
          <input
            type="text"
            value={coachNumber}
            onChange={(e) => setCoachNumber(e.target.value)}
            placeholder="e.g., B3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
        </div>

        {/* Seat Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Seat Number
          </label>
          <input
            type="text"
            value={seatNumber}
            onChange={(e) => setSeatNumber(e.target.value)}
            placeholder="e.g., 23"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
        </div>

        {/* Estimated Arrival */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
            <Clock className="h-4 w-4 text-purple-500" /> Estimated Arrival Time
          </label>
          <input
            type="time"
            value={estimatedArrival}
            onChange={(e) => setEstimatedArrival(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            required
          />
        </div>

        {/* Submit Button */}
        <div className="md:col-span-2 lg:col-span-3">
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-orange-600 hover:to-red-600 transition duration-300 transform hover:scale-105"
          >
            Set Journey Details & Start Ordering
          </button>
        </div>
      </form>
    </div>
  );
};
