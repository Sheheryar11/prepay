import { ArrowLeft, Phone, Tv } from "lucide-react";

const steps = [
  "Start Activation",
  "Confirm your service address",
  "Activate your number",
  "Activate your device",
  "Success",
];

const ServiceActivation = () => {
  return (
    <div className="min-h-screen flex flex-col items-center px-4 py-10">

      {/* Root container */}
      <div className="max-w-[1280px] mx-auto text-center w-full">

        {/* Stepper */}
        <div className="w-full max-w-[640px] mb-8 sm:mb-12 mx-auto">
          <div className="flex items-center justify-between relative">
            {steps.map((label, i) => (
              <div key={label} className="flex flex-col items-center z-10 flex-1">
                <div
                  className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 ${
                    i === 0
                      ? "bg-black border-black"
                      : "bg-white border-gray-400"
                  }`}
                />
                <span className="text-[10px] sm:text-[11px] text-gray-500 mt-2 text-center leading-tight max-w-[80px]">
                  {label}
                </span>
              </div>
            ))}

            {/* Connector line */}
            <div className="absolute top-1.5 sm:top-[7px] left-[10%] right-[10%] h-px bg-gray-300 z-0" />
          </div>
        </div>

        {/* Card */}
        <div className="w-full max-w-[640px] rounded-xl bg-white shadow-md overflow-hidden mx-auto">

          {/* Header */}
          <div className="bg-red-500 px-6 py-6 flex items-center gap-4">
            <button className="text-white hover:opacity-80">
              <ArrowLeft className="w-6 h-6" />
            </button>

            <h1 className="text-white text-[22px] font-bold">
              Hooray! Now, Let's activate your service!
            </h1>
          </div>

          {/* Body */}
          <div className="px-8 py-8 text-left">

            {/* Badge */}
            <span className="inline-block text-sm bg-gray-100 text-black border px-2 py-1 mb-6 rounded">
              Activation needed
            </span>

            {/* Your Line */}
            <div className="mb-6">

              <div className="flex justify-between mb-3">
                <h2 className="font-bold text-gray-800">Your Line</h2>

                <button className="text-red-500 hover:underline">
                  view details
                </button>
              </div>

              <div className="space-y-3">

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-red-500" />
                  </div>

                  <span className="text-gray-700">
                    Not yet activated
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
                    <Tv className="w-4 h-4 text-red-500" />
                  </div>

                  <span className="text-gray-700">
                    Unlimited Plus
                  </span>
                </div>

              </div>
            </div>

            {/* Activation info */}
            <div className="mb-6">

              <h2 className="font-bold text-gray-800 mb-2">
                Activate your service
              </h2>

              <p className="text-gray-500 mb-3">
                Before you start,
              </p>

              <ul className="space-y-2">
                <li className="flex gap-2 text-gray-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
                  Make sure you have the device you want to connect
                </li>

                <li className="flex gap-2 text-gray-700">
                  <span className="w-2 h-2 bg-red-500 rounded-full mt-2"></span>
                  It's connected to wifi
                </li>
              </ul>

            </div>

            {/* Button */}
            <div className="flex justify-center mb-8">
              <button className="bg-black border-none text-white px-8 py-3 rounded-full text-[14px] sm:text-[15px] font-semibold hover:opacity-90 transition-opacity">
                Start activation
              </button>
            </div>

            {/* Warning */}
            <div className="bg-yellow-50 rounded-xl p-6 mb-6 text-left">

              <p className="font-bold text-gray-800 mb-4">
                Your device must be carrier-unlocked.
              </p>

              <p className="font-bold text-gray-800 mb-1">
                What is a 'locked' device
              </p>

              <p className="text-sm text-gray-600 mb-4">
                Carriers often lock phones you buy through them so they only
                work on their network. You can usually request an unlock once
                your contract ends.
              </p>

              <p className="font-bold text-gray-800 mb-1">
                How to unlock my device
              </p>

              <p className="text-sm text-gray-600">
                Contact your current carrier and ask about unlocking. Most
                carriers will unlock your device if it's paid off and not
                under contract.
              </p>

            </div>

            {/* Help link */}
            <div className="flex justify-end">
              <button className="text-red-500 hover:underline">
                I need help
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceActivation;