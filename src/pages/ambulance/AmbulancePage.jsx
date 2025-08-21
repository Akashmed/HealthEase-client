import { useState } from "react"
import { ArrowLeft, MapPin } from "lucide-react"
import { Link } from "react-router-dom"

const ambulances = [
  {
    id: 1,
    driver: "Ahmed Rahman",
    position: { top: "30%", left: "25%" },
    image: "/male-driver-portrait.png",
  },
  {
    id: 2,
    driver: "Fatima Khan",
    position: { top: "60%", left: "70%" },
    image: "/female-driver-portrait.png",
  },
  {
    id: 3,
    driver: "Mohammad Ali",
    position: { top: "45%", left: "50%" },
    image: "/male-driver-portrait-2.png",
  },
]

export default function AmbulancePage() {
  const [hoveredAmbulance, setHoveredAmbulance] = useState(null)

  return (
    <div className="min-h-screen bg-gray-100 relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-white/90 backdrop-blur-sm border-b p-4">
        <div className="flex items-center gap-4">
          <Link to="/">
            <button variant="ghost" size="sm" className="flex justify-center items-center bg-gray-200 px-3 py-1 rounded-md">
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </button>
          </Link>
          <h1 className="text-xl font-semibold">Available Ambulances</h1>
        </div>
      </div>

      {/* Map Background */}
      <div
        className="w-full h-screen bg-cover bg-center relative"
        style={{
          backgroundImage: `url('/city-map-street-view.png')`,
        }}
      >
        {/* Ambulance Icons */}
        {ambulances.map((ambulance) => (
          <div
            key={ambulance.id}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer"
            style={{
              top: ambulance.position.top,
              left: ambulance.position.left,
            }}
            onMouseEnter={() => setHoveredAmbulance(ambulance.id)}
            onMouseLeave={() => setHoveredAmbulance(null)}
          >
            {/* Ambulance Icon */}
            <div className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-colors">
              <MapPin className="h-6 w-6" />
            </div>

            {/* Tooltip */}
            {hoveredAmbulance === ambulance.id && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-white rounded-lg shadow-xl p-4 min-w-48 border">
                <div className="flex items-center gap-3">
                  <img
                    src={ambulance.image || "/placeholder.svg"}
                    alt={ambulance.driver}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{ambulance.driver}</p>
                    <p className="text-sm text-gray-600">Available Now</p>
                  </div>
                </div>
                <button size="sm" className="w-full mt-3 bg-red-600 hover:bg-red-700">
                  Book This Ambulance
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
