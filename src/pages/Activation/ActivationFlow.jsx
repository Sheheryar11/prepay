import React from 'react';

const ActivateStep = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 font-sans">
      {/* Main Container */}
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="p-8 text-center border-b border-gray-50">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Hooray! Now, Let's activate your service! [cite: 14]
          </h1>
          <p className="text-blue-600 font-medium">Activation needed [cite: 15]</p>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Left Side: Plan Info */}
          <div className="flex-1 p-8 bg-blue-50/30 border-r border-gray-50">
            <div className="mb-6">
              <span className="text-sm uppercase tracking-wider text-gray-500 font-semibold">Your Line [cite: 16]</span>
              <p className="text-xl font-bold text-gray-800">Unlimited Plus </p>
              <div className="mt-2 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                Not yet activated [cite: 17]
              </div>
            </div>
            
            <button className="text-blue-600 hover:underline text-sm font-semibold">
              View details [cite: 24]
            </button>
          </div>

          {/* Right Side: Instructions */}
          <div className="flex-[1.5] p-8">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Before you start [cite: 20]</h2>
            
            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs mr-3 mt-0.5">1</div>
                <p className="text-gray-600">Make sure you have the device you want to connect [cite: 21]</p>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0 h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs mr-3 mt-0.5">2</div>
                <p className="text-gray-600">It's connected to Wi-Fi [cite: 22]</p>
              </li>
              <li className="flex items-start border-t pt-4 mt-4">
                <div className="flex-shrink-0 text-amber-500 mr-3">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-800 font-semibold">Your device must be carrier-unlocked. </p>
                  <button className="text-blue-600 text-sm hover:underline mt-1">What is a 'locked' device? [cite: 26]</button>
                </div>
              </li>
            </ul>

            <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition duration-200 shadow-lg shadow-blue-200">
              Start activation 
            </button>
          </div>
        </div>
      </div>

      {/* Unlock Info Section */}
      <div className="max-w-4xl w-full mt-8 p-6 bg-white rounded-xl border border-dashed border-gray-300">
        <h3 className="font-bold text-gray-800 mb-2">How to unlock my device [cite: 29]</h3>
        <p className="text-sm text-gray-600 leading-relaxed">
          Contact your current carrier and ask about unlocking. Most carriers will unlock your device if it's paid off and not under contract. [cite: 30]
        </p>
      </div>
    </div>
  );
};

export default ActivateStep;