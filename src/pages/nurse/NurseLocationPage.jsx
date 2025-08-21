import { useState } from "react"
import { ArrowLeft, MapPin, Star, ChevronDown } from "lucide-react"
import { Link } from "react-router-dom"

const locations = ["Gulshan", "Banani", "Badda", "Mirpur"]

const nursesByLocation = {
  Gulshan: [
    {
      id: 1,
      name: "Dr. Sarah Ahmed",
      description: "Experienced home care nurse with 8+ years",
      image: "/female-nurse-portrait.png",
      rating: 4.9,
      specialization: "General Care",
    },
    {
      id: 2,
      name: "Nurse Rashida Begum",
      description: "Specialized in elderly care and medication",
      image: "/female-nurse-portrait-2.png",
      rating: 4.8,
      specialization: "Elderly Care",
    },
  ],
  Banani: [
    {
      id: 3,
      name: "Nurse Fatima Khan",
      description: "Pediatric care specialist with gentle approach",
      image: "/female-nurse-portrait-3.png",
      rating: 4.9,
      specialization: "Pediatric Care",
    },
    {
      id: 4,
      name: "Dr. Nasir Uddin",
      description: "Male nurse specializing in physiotherapy",
      image: "/male-nurse-portrait.png",
      rating: 4.7,
      specialization: "Physiotherapy",
    },
  ],
  Badda: [
    {
      id: 5,
      name: "Nurse Amina Khatun",
      description: "Post-surgery care and wound management",
      image: "/female-nurse-portrait-4.png",
      rating: 4.8,
      specialization: "Post-Surgery Care",
    },
  ],
  Mirpur: [
    {
      id: 6,
      name: "Nurse Rahima Begum",
      description: "Maternal and newborn care specialist",
      image: "/female-nurse-portrait-5.png",
      rating: 4.9,
      specialization: "Maternal Care",
    },
    {
      id: 7,
      name: "Dr. Karim Hassan",
      description: "Critical care nurse with ICU experience",
      image: "/male-nurse-portrait-2.png",
      rating: 4.8,
      specialization: "Critical Care",
    },
  ],
}

export default function NurseLocationPage() {
  const [selectedLocation, setSelectedLocation] = useState("")

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b p-4">
        <div className="flex items-center gap-4 max-w-4xl mx-auto">
          <Link to="/">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
              <ArrowLeft className="h-4 w-4" />
              Back
            </button>
          </Link>
          <h1 className="text-xl font-semibold">Select Location</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Location Dropdown */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100">
          <div className="p-4 sm:p-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900 break-words">Choose Your Area</h2>
                  <p className="text-xs sm:text-sm text-gray-600 break-words">
                    Select your location to find nearby nurses
                  </p>
                </div>
              </div>

              <div className="relative">
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full p-3 sm:p-4 pr-10 sm:pr-12 text-base sm:text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-200 appearance-none bg-white cursor-pointer hover:border-gray-300 max-w-full overflow-hidden"
                  style={{ maxWidth: "100%" }}
                >
                  <option value="" className="truncate">
                    Select your area...
                  </option>
                  {locations.map((location) => (
                    <option key={location} value={location} className="py-2 truncate max-w-full">
                      {location}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 sm:right-4 top-1/2 transform -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-gray-400 pointer-events-none" />
              </div>

              {!selectedLocation && (
                <div className="pt-2">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
                    {locations.map((location) => (
                      <button
                        key={location}
                        onClick={() => setSelectedLocation(location)}
                        className="p-2 sm:p-3 text-xs sm:text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors border border-blue-200 hover:border-blue-300 min-w-0 truncate"
                      >
                        {location}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Nurses List */}
        {selectedLocation && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 min-w-0 flex-1 break-words">
                Available Nurses in {selectedLocation}
              </h3>
              <span className="text-xs sm:text-sm text-gray-600 bg-gray-100 px-2 sm:px-3 py-1 rounded-full whitespace-nowrap">
                {nursesByLocation[selectedLocation]?.length} available
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-1 lg:grid-cols-2">
              {nursesByLocation[selectedLocation]?.map((nurse) => (
                <Link key={nurse.id} to={`/nurse/${nurse.id}`}>
                  <div className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer transform hover:-translate-y-1">
                    <div className="p-4 sm:p-6">
                      <div className="flex gap-3 sm:gap-4">
                        <img
                          src={nurse.image || "/placeholder.svg"}
                          alt={nurse.name}
                          className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover border-2 border-gray-100 flex-shrink-0"
                        />
                        <div className="flex-1 space-y-2 min-w-0">
                          <h4 className="font-bold text-gray-900 text-base sm:text-lg break-words">{nurse.name}</h4>
                          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed break-words">
                            {nurse.description}
                          </p>
                          <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-lg">
                              <Star className="h-3 w-3 sm:h-4 sm:w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-xs sm:text-sm font-bold text-yellow-700">{nurse.rating}</span>
                            </div>
                            <span className="text-xs sm:text-sm text-blue-600 font-semibold bg-blue-50 px-2 py-1 rounded-lg truncate">
                              {nurse.specialization}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
