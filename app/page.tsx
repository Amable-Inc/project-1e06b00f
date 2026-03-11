'use client';

import { useState } from 'react';
import { MapPin, Clock, DollarSign, Users } from 'lucide-react';

const vehicles = [
  {
    id: 'uberx',
    name: 'UberX',
    description: 'Affordable, everyday rides',
    capacity: '1-4',
    priceMultiplier: 1,
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop',
    eta: '2 min',
  },
  {
    id: 'comfort',
    name: 'Comfort',
    description: 'Newer cars with extra legroom',
    capacity: '1-4',
    priceMultiplier: 1.3,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=400&h=300&fit=crop',
    eta: '3 min',
  },
  {
    id: 'xl',
    name: 'UberXL',
    description: 'Affordable rides for groups up to 6',
    capacity: '1-6',
    priceMultiplier: 1.6,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=400&h=300&fit=crop',
    eta: '4 min',
  },
  {
    id: 'black',
    name: 'Uber Black',
    description: 'Premium rides in luxury cars',
    capacity: '1-4',
    priceMultiplier: 2.2,
    image: 'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=400&h=300&fit=crop',
    eta: '5 min',
  },
];

export default function Home() {
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0]);
  const [showVehicles, setShowVehicles] = useState(false);

  const calculatePrice = () => {
    const basePrice = 5;
    const distance = Math.random() * 10 + 2; // Simulated distance
    return (basePrice + distance * 2 * selectedVehicle.priceMultiplier).toFixed(2);
  };

  const handleRequestRide = () => {
    if (pickup && dropoff) {
      setShowVehicles(true);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Uber</h1>
            <nav className="flex gap-6">
              <button className="hover:text-gray-300 transition">Ride</button>
              <button className="hover:text-gray-300 transition">Drive</button>
              <button className="hover:text-gray-300 transition">More</button>
              <button className="px-4 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition">
                Sign in
              </button>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-12">
          {/* Left Side - Booking Form */}
          <div className="space-y-6">
            <div>
              <h2 className="text-5xl font-bold text-gray-900 mb-4">
                Go anywhere with Uber
              </h2>
              <p className="text-xl text-gray-600">
                Request a ride, hop in, and go.
              </p>
            </div>

            {/* Location Inputs */}
            <div className="bg-white rounded-lg shadow-lg p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pickup location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={pickup}
                    onChange={(e) => setPickup(e.target.value)}
                    placeholder="Enter pickup location"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dropoff location
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    value={dropoff}
                    onChange={(e) => setDropoff(e.target.value)}
                    placeholder="Enter destination"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent outline-none"
                  />
                </div>
              </div>

              <button
                onClick={handleRequestRide}
                disabled={!pickup || !dropoff}
                className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                See prices
              </button>
            </div>

            {/* Vehicle Selection */}
            {showVehicles && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-bold mb-4">Choose a ride</h3>
                <div className="space-y-3">
                  {vehicles.map((vehicle) => (
                    <button
                      key={vehicle.id}
                      onClick={() => setSelectedVehicle(vehicle)}
                      className={`w-full p-4 rounded-lg border-2 transition text-left ${
                        selectedVehicle.id === vehicle.id
                          ? 'border-black bg-gray-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex gap-4">
                          <img
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="w-20 h-16 object-cover rounded"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-semibold text-lg">{vehicle.name}</h4>
                              <span className="flex items-center text-sm text-gray-600">
                                <Clock className="h-4 w-4 mr-1" />
                                {vehicle.eta}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">{vehicle.description}</p>
                            <p className="text-sm text-gray-500 flex items-center mt-1">
                              <Users className="h-4 w-4 mr-1" />
                              {vehicle.capacity}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold flex items-center">
                            <DollarSign className="h-5 w-5" />
                            {calculatePrice()}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                <button className="w-full bg-black text-white py-4 rounded-lg font-semibold hover:bg-gray-800 transition mt-4">
                  Request {selectedVehicle.name}
                </button>
              </div>
            )}
          </div>

          {/* Right Side - Map Placeholder */}
          <div className="hidden lg:block">
            <div className="sticky top-6 bg-gray-200 rounded-lg overflow-hidden h-[600px] relative">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=1200&fit=crop"
                alt="City map"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-10 flex items-center justify-center">
                <div className="bg-white px-6 py-3 rounded-full shadow-lg">
                  <p className="text-sm font-medium">Interactive map view</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="py-16">
          <h2 className="text-3xl font-bold text-center mb-12">
            Why ride with us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Reliable rides</h3>
              <p className="text-gray-600">
                Get picked up quickly and reliably, wherever you are
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Budget-friendly</h3>
              <p className="text-gray-600">
                Compare prices and choose the option that fits your budget
              </p>
            </div>
            <div className="text-center">
              <div className="bg-gray-200 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Ride together</h3>
              <p className="text-gray-600">
                Choose from various vehicle options to fit your group size
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About us</a></li>
                <li><a href="#" className="hover:text-white transition">Our offerings</a></li>
                <li><a href="#" className="hover:text-white transition">Newsroom</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Products</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Ride</a></li>
                <li><a href="#" className="hover:text-white transition">Drive</a></li>
                <li><a href="#" className="hover:text-white transition">Eat</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Global citizenship</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Safety</a></li>
                <li><a href="#" className="hover:text-white transition">Diversity</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Travel</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Airports</a></li>
                <li><a href="#" className="hover:text-white transition">Cities</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© 2024 Uber Clone. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
