import { useNavigate } from "react-router-dom";

export default function InternationalTopUp() {
    const navigate = useNavigate();

    const carriers = [
        { id: "chatr", name: "chatr MOBILE", logo: "/images/chatr.png" },
        { id: "natcom", name: "My natcom", logo: "/images/natcom.png" },
        { id: "claro", name: "Claro", logo: "/images/Claro.png" },
        { id: "tigo", name: "tigo", logo: "/images/tigo.png" },
        { id: "flow", name: "FLOW", logo: "/images/Flow.png" },
    ];

    const handleNavigation = (e) => {
        const destination = e.target.value;
        if (destination === "usa") {
            // Make sure this matches the path in App.jsx
            navigate("/TopUpMobile"); 
        }
    };

    return (
        <div className="min-h-screen bg-white">
            <section className="py-12">
                <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10">
                    <div>
                        <h1 className="text-3xl lg:text-4xl xl:text-5xl font-semibold text-[#111] leading-tight mb-3">
                            International top-up
                        </h1>
                        <p className="text-gray-700 text-lg mt-2">
                            Keep them close, no matter the distance
                        </p>

                        <div className="mt-6 bg-gray-200 backdrop-blur rounded-xl p-4 w-[320px] shadow-sm">
                            <label className="text-md text-gray-800 block mb-2">
                                Country of use
                            </label>
                            <select 
                                onChange={handleNavigation}
                                className="w-full bg-white rounded-lg border border-gray-200 px-3 py-2 focus:outline-none"
                                defaultValue="international"
                            >
                                <option value="usa">United States of America</option>
                                <option value="international">International Top-up</option>
                            </select>
                        </div>
                    </div>

                    <div className="flex justify-center md:justify-end">
                        <img
                            src="/images/mobile-topup.png"
                            alt="Mobile top-up illustration"
                            className="drop-shadow-xl w-full max-w-100"
                        />
                    </div>
                </div>
            </section>

            {/* CARRIERS GRID */}
            <div className="flex flex-wrap gap-4 mt-6 items-center justify-center max-w-6xl mx-auto px-6 mb-12">
                {carriers.map((carrier) => (
                    <div 
                        key={carrier.id} 
                        className="flex items-center justify-center"
                        // Ensure this navigates to your step page
                        onClick={() => navigate("/ActivateStep", { state: { carrier } })}
                    >
                        <img
                            src={carrier.logo}
                            alt={carrier.name}
                            className="w-40 hover:scale-105 transition-transform duration-300 cursor-pointer object-contain"
                        />
                    </div>
                ))}
            </div>

          
        </div>
    );
}