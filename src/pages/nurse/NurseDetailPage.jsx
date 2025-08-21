import { ArrowLeft, Star, Clock, Award, MapPin } from "lucide-react"
import { Link, useParams } from "react-router-dom"

// Mock nurse data
const nurses = {
    1: {
        name: "Dr. Sarah Ahmed",
        image: "/female-nurse-portrait.png",
        experience: "8+ years",
        specialization: "General Care",
        rating: 4.9,
        reviews: 127,
        location: "Gulshan",
        description:
            "Experienced home care nurse specializing in general patient care, medication management, and health monitoring. Dedicated to providing compassionate and professional healthcare services in the comfort of your home.",
        qualifications: ["BSN - Bachelor of Science in Nursing", "Certified Home Health Aide", "CPR & First Aid Certified"],
        services: ["Medication Administration", "Vital Signs Monitoring", "Wound Care", "Health Assessment"],
    },
    2: {
        name: "Nurse Rashida Begum",
        image: "/female-nurse-portrait-2.png",
        experience: "12+ years",
        specialization: "Elderly Care",
        rating: 4.8,
        reviews: 89,
        location: "Gulshan",
        description:
            "Specialized in elderly care with extensive experience in managing chronic conditions and providing compassionate care for senior patients.",
        qualifications: ["Diploma in Nursing", "Geriatric Care Certification", "Dementia Care Training"],
        services: ["Elderly Care", "Chronic Disease Management", "Mobility Assistance", "Companionship"],
    },
    3: {
        name: "Nurse Fatima Khan",
        image: "/female-nurse-portrait-3.png",
        experience: "6+ years",
        specialization: "Pediatric Care",
        rating: 4.9,
        reviews: 156,
        location: "Banani",
        description:
            "Pediatric care specialist with a gentle approach to treating children and supporting families through health challenges.",
        qualifications: ["BSN with Pediatric Focus", "Pediatric Advanced Life Support", "Child Development Certification"],
        services: ["Child Health Monitoring", "Vaccination Support", "Newborn Care", "Family Education"],
    },
    4: {
        name: "Dr. Nasir Uddin",
        image: "/male-nurse-portrait.png",
        experience: "10+ years",
        specialization: "Physiotherapy",
        rating: 4.7,
        reviews: 94,
        location: "Banani",
        description:
            "Male nurse specializing in physiotherapy and rehabilitation services for patients recovering from injuries or surgeries.",
        qualifications: ["Bachelor in Physiotherapy", "Sports Injury Certification", "Rehabilitation Specialist"],
        services: ["Physical Therapy", "Rehabilitation", "Exercise Programs", "Pain Management"],
    },
    5: {
        name: "Nurse Amina Khatun",
        image: "/female-nurse-portrait-4.png",
        experience: "9+ years",
        specialization: "Post-Surgery Care",
        rating: 4.8,
        reviews: 73,
        location: "Badda",
        description:
            "Expert in post-surgery care and wound management, ensuring proper recovery and healing for surgical patients.",
        qualifications: ["BSN - Surgical Nursing", "Wound Care Certification", "Post-Op Care Training"],
        services: ["Post-Surgery Monitoring", "Wound Management", "Pain Assessment", "Recovery Support"],
    },
    6: {
        name: "Nurse Rahima Begum",
        image: "/female-nurse-portrait-5.png",
        experience: "11+ years",
        specialization: "Maternal Care",
        rating: 4.9,
        reviews: 142,
        location: "Mirpur",
        description:
            "Maternal and newborn care specialist providing comprehensive support for new mothers and their babies.",
        qualifications: ["Midwifery Certification", "Lactation Consultant", "Newborn Care Specialist"],
        services: ["Prenatal Care", "Postpartum Support", "Breastfeeding Support", "Newborn Care"],
    },
    7: {
        name: "Dr. Karim Hassan",
        image: "/male-nurse-portrait-2.png",
        experience: "15+ years",
        specialization: "Critical Care",
        rating: 4.8,
        reviews: 68,
        location: "Mirpur",
        description:
            "Critical care nurse with extensive ICU experience, providing high-level medical care for critically ill patients at home.",
        qualifications: ["MSN - Critical Care", "ACLS Certification", "Ventilator Management"],
        services: ["Critical Care Monitoring", "Advanced Life Support", "Ventilator Care", "Emergency Response"],
    },
}

export default function NurseDetailPage() {
    const { id } = useParams();  
    const intId = parseInt(id, 10); 
    const nurse = nurses[intId];


    if (!nurse) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Nurse Not Found</h1>
                    <Link to="/nurse-location">
                        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors">
                            Back to Nurses
                        </button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b p-4">
                <div className="flex items-center gap-4 max-w-4xl mx-auto">
                    <Link to="/nurse-location">
                        <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors">
                            <ArrowLeft className="h-4 w-4" />
                            Back
                        </button>
                    </Link>
                    <h1 className="text-xl font-semibold">Nurse Details</h1>
                </div>
            </div>

            <div className="max-w-4xl mx-auto p-4 pb-24">
                {/* Nurse Profile */}
                <div className="bg-white rounded-lg shadow-sm border mb-6">
                    <div className="p-6">
                        <div className="flex flex-col md:flex-row gap-6">
                            <img
                                src={nurse.image || "/placeholder.svg"}
                                alt={nurse.name}
                                className="w-48 h-48 rounded-lg object-cover mx-auto md:mx-0"
                            />
                            <div className="flex-1 space-y-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-2">{nurse.name}</h2>
                                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="h-4 w-4" />
                                            {nurse.location}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Clock className="h-4 w-4" />
                                            {nurse.experience} experience
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 mb-4">
                                        <div className="flex items-center gap-1">
                                            <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                            <span className="font-semibold">{nurse.rating}</span>
                                            <span className="text-gray-600">({nurse.reviews} reviews)</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Award className="h-5 w-5 text-blue-600" />
                                        <span className="font-semibold text-blue-600">{nurse.specialization}</span>
                                    </div>
                                    <p className="text-gray-700 leading-relaxed">{nurse.description}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Qualifications */}
                <div className="bg-white rounded-lg shadow-sm border mb-6">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Qualifications</h3>
                        <ul className="space-y-2">
                            {nurse.qualifications.map((qualification, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    <span className="text-gray-700">{qualification}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Services */}
                <div className="bg-white rounded-lg shadow-sm border mb-6">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold mb-4">Services Offered</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {nurse.services.map((service, index) => (
                                <div key={index} className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    <span className="text-gray-700">{service}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Fixed Book Now Button */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-4">
                <div className="max-w-4xl mx-auto">
                    <button className="w-full h-14 text-lg font-semibold bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-lg transition-colors">
                        Book Now - ৳500/hour
                    </button>
                </div>
            </div>
        </div>
    )
}
