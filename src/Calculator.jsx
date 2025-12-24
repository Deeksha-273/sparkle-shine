import React, { useState } from 'react';
import { Check } from 'lucide-react';

const Calculator = () => {
  const [carType, setCarType] = useState('sedan');
  const [addons, setAddons] = useState({ petHair: false, ceramic: false, interior: false });

  const basePrice = carType === 'sedan' ? 100 : 130;
  let total = basePrice;
  if (addons.petHair) total += 25;
  if (addons.ceramic) total += 60;
  if (addons.interior) total += 40;

  return (
    <div id="calculator" className="py-24 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Transparent Pricing</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">Choose your vehicle and add-ons. No hidden fees.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          
          {/* LEFT: Controls */}
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm">1</span>
                Select Vehicle
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {['sedan', 'suv'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setCarType(type)}
                    className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      carType === type 
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-md transform scale-[1.02]' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 bg-white dark:bg-gray-800'
                    }`}
                  >
                    <div className="font-bold capitalize text-gray-900 dark:text-white">{type}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">Starts at ${type === 'sedan' ? '100' : '130'}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm">2</span>
                Customize
              </h3>
              <div className="space-y-3">
                {[
                  { id: 'petHair', label: 'Pet Hair Removal', price: 25 },
                  { id: 'interior', label: 'Deep Interior Shampoo', price: 40 },
                  { id: 'ceramic', label: 'Ceramic Spray Wax', price: 60 },
                ].map((addon) => (
                  <div 
                    key={addon.id}
                    onClick={() => setAddons({...addons, [addon.id]: !addons[addon.id]})}
                    className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                      addons[addon.id] 
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20 shadow-sm' 
                        : 'border-gray-200 dark:border-gray-700 hover:border-blue-200 dark:hover:border-blue-800 bg-white dark:bg-gray-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        addons[addon.id] ? 'bg-blue-600 border-blue-600' : 'border-gray-300 dark:border-gray-600'
                      }`}>
                        {addons[addon.id] && <Check className="w-4 h-4 text-white" />}
                      </div>
                      <span className="font-semibold text-gray-700 dark:text-gray-200">{addon.label}</span>
                    </div>
                    <span className="font-bold text-gray-900 dark:text-white">+${addon.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Summary Card */}
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 h-fit sticky top-24 transition-colors">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Order Summary</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600 dark:text-gray-400">
                <span className="capitalize">{carType} Base Price</span>
                <span className="font-medium">${basePrice}</span>
              </div>
              
              {Object.entries(addons).map(([key, value]) => (
                value && (
                  <div key={key} className="flex justify-between text-blue-600 dark:text-blue-400">
                    <span>+ {key === 'petHair' ? 'Pet Hair' : key === 'ceramic' ? 'Ceramic Wax' : 'Shampoo'}</span>
                    <span className="font-medium">
                      ${key === 'petHair' ? 25 : key === 'ceramic' ? 60 : 40}
                    </span>
                  </div>
                )
              ))}

              <div className="h-px bg-gray-200 dark:bg-gray-700 my-4"></div>
              
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-900 dark:text-white">Total Estimate</span>
                <span className="text-4xl font-extrabold text-blue-600 dark:text-blue-400">${total}</span>
              </div>
            </div>

            <button className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transform hover:-translate-y-1 transition-all shadow-lg shadow-blue-600/30">
              Book Appointment
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">No credit card required for booking.</p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Calculator;