import { Link } from 'react-router-dom';
import Header from '../components/Header';

const ArtCuration = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left Side - Back Button and Image */}
            <div className="space-y-6">
              <Link 
                to="/" 
                className="inline-flex items-center space-x-2 border-2 border-coral rounded-lg px-4 py-2 text-gray-800 hover:bg-coral hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Back</span>
              </Link>

              {/* Main Image */}
              <div className="bg-white p-4 shadow-2xl rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=800&fit=crop" 
                  alt="Art Curation"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              
              <p className="text-gray-800 text-2xl md:text-3xl font-serif text-center lg:text-left">
                Art Curation
              </p>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-8">
              {/* Quote */}
              <div className="text-center lg:text-left">
                <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-800 italic mb-2">
                  "V take art where it belongs, to the people."
                </p>
                <p className="text-lg md:text-xl text-gray-600 mb-4">– Vernita Verma</p>
                <svg className="w-48 h-4 mx-auto lg:mx-0" viewBox="0 0 192 16" fill="none">
                  <path d="M0 8 Q48 0 96 8 T192 8" stroke="#3F51B5" strokeWidth="3" fill="none" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Main Text */}
              <div className="space-y-6 text-gray-800 text-base md:text-lg leading-relaxed font-serif">
                <p>
                  Art isn't meant to sit on distant walls - it's meant to breathe, to travel, to belong. Through every festival, every performance, and every gathering, we help stories find their stage and their people.
                </p>
                
                <div>
                  <p className="font-semibold mb-3">V curates:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Art Festivals</li>
                    <li>Live Performances</li>
                    <li>Community Events</li>
                    <li>Cultural Storytelling</li>
                  </ul>
                </div>
              </div>

              {/* Explore Now Button */}
              <div className="flex items-center space-x-2 text-orange-red cursor-pointer group">
                <span className="text-lg md:text-xl font-medium">Explore Now</span>
                <svg className="w-6 h-6 transform group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>

          {/* Decorative Icons */}
          <div className="relative mt-16">
            {/* Framed Picture - Top Right */}
            <div className="absolute top-0 right-0 opacity-60">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="15" width="50" height="40" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="20" y="20" width="40" height="30" stroke="#3F51B5" strokeWidth="1.5" fill="none"/>
                <path d="M30 30 Q40 25 50 30" stroke="#3F51B5" strokeWidth="1.5" fill="none"/>
                <circle cx="45" cy="20" r="3" fill="#3F51B5"/>
              </svg>
            </div>

            {/* Grid Icon - Middle Right */}
            <div className="absolute top-1/2 right-20 opacity-60">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="15" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="30" y="15" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="45" y="15" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="15" y="30" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="30" y="30" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="45" y="30" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="15" y="45" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="30" y="45" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="45" y="45" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Tent/Stage Icon - Bottom Right */}
            <div className="absolute bottom-0 right-0 opacity-60">
              <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 40 L35 20 L50 40" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="15" y="40" width="40" height="5" fill="#E53935"/>
                <path d="M20 45 L35 30 L50 45" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Hand with Shapes - Bottom Left */}
            <div className="absolute bottom-0 left-0 opacity-60">
              <svg width="65" height="65" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 50 Q25 40 30 50 Q35 40 40 50" stroke="#3F51B5" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <rect x="35" y="25" width="12" height="12" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <circle cx="25" cy="20" r="6" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M45 20 L50 25 L45 30 L40 25 Z" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M30 30 Q35 25 40 30" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ArtCuration;

