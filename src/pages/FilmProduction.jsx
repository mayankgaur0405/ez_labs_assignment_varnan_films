import { Link } from 'react-router-dom';
import Header from '../components/Header';

const FilmProduction = () => {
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
                  src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&h=800&fit=crop" 
                  alt="Film Production"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              
              <p className="text-gray-800 text-2xl md:text-3xl font-serif text-center lg:text-left">
                Film Production
              </p>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-8">
              {/* Quote */}
              <div className="text-center lg:text-left">
                <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-800 italic mb-2">
                  "Filmmaking is a chance to live many lifetimes."
                </p>
                <p className="text-lg md:text-xl text-gray-600 mb-4">- Robert Altman</p>
                <svg className="w-48 h-4 mx-auto lg:mx-0" viewBox="0 0 192 16" fill="none">
                  <path d="M0 8 Q48 0 96 8 T192 8" stroke="#3F51B5" strokeWidth="3" fill="none" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Main Text */}
              <div className="space-y-6 text-gray-800 text-base md:text-lg leading-relaxed font-serif">
                <p>
                  Who says films are just an escape?<br />
                  We see them as a way to live many lives - to<br />
                  feel, to explore, and to tell stories that stay.<br />
                  And with each film, we carry new memories<br />
                  and new reasons to keep creating.
                </p>
                
                <div>
                  <p className="font-semibold mb-3">V crafts:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Documentaries</li>
                    <li>Corporate Videos</li>
                    <li>2D Animation Videos</li>
                    <li>3D Animation Videos</li>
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
            {/* Film Projector - Top Right */}
            <div className="absolute top-0 right-0 opacity-60">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="30" width="40" height="30" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <circle cx="40" cy="45" r="8" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="15" y="35" width="5" height="20" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Camera - Bottom Left */}
            <div className="absolute bottom-0 left-0 opacity-60">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="20" width="30" height="25" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <circle cx="30" cy="32" r="8" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="20" y="10" width="20" height="5" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Camcorder - Middle Right */}
            <div className="absolute top-1/2 right-20 opacity-60">
              <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="20" y="25" width="30" height="20" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="25" y="30" width="20" height="10" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="45" y="28" width="8" height="14" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Tripod - Bottom Right */}
            <div className="absolute bottom-0 right-0 opacity-60">
              <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                <line x1="25" y1="10" x2="25" y2="40" stroke="#3F51B5" strokeWidth="2"/>
                <line x1="10" y1="40" x2="40" y2="40" stroke="#3F51B5" strokeWidth="2"/>
                <line x1="10" y1="40" x2="25" y2="30" stroke="#3F51B5" strokeWidth="2"/>
                <line x1="40" y1="40" x2="25" y2="30" stroke="#3F51B5" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default FilmProduction;

