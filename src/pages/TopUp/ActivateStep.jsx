import { Lock, Torus } from "lucide-react";
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom"; // Import these
import FAQ from "../Faq";

export default function ActivateStep() {
  const location = useLocation();
  const navigate = useNavigate();

  // 1. Get the carrier data from the navigation state
  const { carrier } = location.state || {};

  const plans = [10, 20, 30, 40, 50, 60]; // Changed to actual price values

  const countries = [
    { name: "United States", code: "us", flag: "https://flagcdn.com/us.svg" },
    { name: "United Kingdom", code: "gb", flag: "https://flagcdn.com/gb.svg" },
    { name: "Canada", code: "ca", flag: "https://flagcdn.com/ca.svg" },
    { name: "Pakistan", code: "pk", flag: "https://flagcdn.com/pk.svg" },
  ];

  const [country, setCountry] = useState(countries[0]);

  const handleChange = (e) => {
    const selected = countries.find((c) => c.code === e.target.value);
    setCountry(selected);
  };

  // 2. Safety Check: If no carrier is found (e.g. direct page refresh), show a message or redirect
  if (!carrier) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-xl">No carrier selected.</h2>
        <button 
          onClick={() => navigate("/")} 
          className="mt-4 bg-black text-white px-6 py-2 rounded-full"
        >
          Return Home
        </button>
      </div>
    );
  }

  return (
    <section className="py-12">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
        
        {/* LEFT CARD */}
        <div className="bg-gray-100 flex flex-col items-center justify-center rounded-xl p-4 shadow-md">
          {/* DYNAMIC IMAGE: Uses carrier.logo from state */}
          <img 
            src={carrier.logo} 
            alt={carrier.name} 
            className="w-80 h-48 object-contain mb-2" 
          />

          <div className="flex gap-6 text-sm text-gray-600 mt-4">
            <div className="flex items-center gap-2">
              <Torus size={18} />
              Instant digital delivery
            </div>
            <div className="flex items-center gap-2">
              <Lock size={18} /> Safe & secure payment
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div>
          {/* DYNAMIC TITLE: Uses carrier.name from state */}
          <h2 className="text-xl font-semibold mb-4">
            {carrier.name} Prepaid Plans USA
          </h2>

          {/* Country Selection */}
          <div className="mb-4">
            <label className="text-sm text-gray-500 block mb-1">
              Country of use
            </label>
            <div className="relative w-48">
              <div className="flex items-center justify-between border rounded-lg px-3 py-2 bg-white">
                <div className="flex items-center gap-2">
                  <img src={country.flag} className="w-5" alt={country.name} />
                  <span className="text-sm text-blue-600">{country.name}</span>
                </div>
                <span className="text-gray-400">▼</span>
              </div>
              <select
                value={country.code}
                onChange={handleChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              >
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Phone input */}
          <div className="mb-6">
            <label className="text-sm font-medium flex items-center gap-2 mb-2">
              📱 Top up a {carrier.name} phone number
            </label>
            <input
              type="text"
              placeholder="+1 201 555 0123"
              className="border-2 border-red-400 rounded-lg px-3 py-2 w-full max-w-sm outline-none focus:border-red-500"
            />
          </div>

          {/* DYNAMIC PLANS */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {plans.map((price, index) => (
              <div
                key={index}
                className="bg-white border  rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-shadow"
              >
                <p className=" text-[var(--black-color)] font-semibold text-xl mb-1">{carrier.name} Refill</p>
                <p className="text-red-500 font-bold text-xl mb-3">
                  ${price} <span className="text-sm text-gray-600">/mo</span>
                </p>
                <button className="bg-black text-white text-sm px-4 py-2 rounded-full w-full hover:bg-gray-800">
                  Buy Now
                </button>
              </div>
            ))}
          </div>

        </div>


          
      </div>
          <div className="w-full mx-auto mt-12 flex flex-col items-center justify-center">
            <img src="/images/bottom-banner.png" alt="Banner" className="w-full rounded-xl" />
          </div>
          <FAQ />
    </section>
  );
}