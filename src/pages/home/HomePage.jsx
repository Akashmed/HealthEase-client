import { Ambulance, UserCheck, Heart, Shield, Clock, Star, Users, Award } from "lucide-react"
import { Link } from "react-router-dom"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="relative min-h-screen">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img src="/modern-medical-facility.png" alt="Healthcare professionals" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-blue-800/85 to-green-800/90"></div>
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {/* Header */}
          <div className="bg-white/10 backdrop-blur-sm border-b border-white/20">
            <div className="max-w-6xl mx-auto px-4 py-6">
              <div className="flex items-center justify-center space-x-3">
                <Heart className="h-10 w-10 text-red-400" />
                <h1 className="text-4xl md:text-5xl font-bold text-white tracking-tight">HealthEase</h1>
                <Shield className="h-10 w-10 text-blue-400" />
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="flex-1 flex items-center justify-center px-4 py-12">
            <div className="text-center space-y-8 max-w-4xl">
              {/* Main Headline */}
              <div className="space-y-6">
                <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
                  Healthcare at Your
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
                    Doorstep
                  </span>
                </h2>
                <p className="text-xl md:text-2xl text-blue-100 leading-relaxed max-w-3xl mx-auto">
                  Professional nurses and emergency ambulances available 24/7. Trusted by thousands of families across
                  Bangladesh.
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center justify-center space-x-2 text-white">
                    <Clock className="h-5 w-5 text-blue-400" />
                    <span className="font-semibold">24/7 Available</span>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center justify-center space-x-2 text-white">
                    <Award className="h-5 w-5 text-green-400" />
                    <span className="font-semibold">Licensed Professionals</span>
                  </div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="flex items-center justify-center space-x-2 text-white">
                    <Users className="h-5 w-5 text-red-400" />
                    <span className="font-semibold">10,000+ Happy Patients</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                <Link to="/ambulance" className="flex-1">
                  <button className="w-full h-16 text-lg font-bold bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white rounded-2xl shadow-2xl hover:shadow-red-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 border border-red-500/30">
                    <Ambulance className="h-7 w-7" />
                    <span>Emergency Ambulance</span>
                  </button>
                </Link>

                <Link to="/nurse-location" className="flex-1">
                  <button className="w-full h-16 text-lg font-bold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-2xl shadow-2xl hover:shadow-blue-500/25 transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-3 border border-blue-500/30">
                    <UserCheck className="h-7 w-7" />
                    <span>Book Home Nurse</span>
                  </button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto pt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white">500+</div>
                  <div className="text-sm text-blue-200">Qualified Nurses</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white">50+</div>
                  <div className="text-sm text-blue-200">Ambulances</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white">4.9</div>
                  <div className="text-sm text-blue-200 flex items-center justify-center gap-1">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    Rating
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-white">24/7</div>
                  <div className="text-sm text-blue-200">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
