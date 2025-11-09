import { Link } from 'react-router-dom';
import Header from '../components/Header';

const Branding = () => {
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
                  src="https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=600&h=800&fit=crop" 
                  alt="Branding"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              
              <p className="text-gray-800 text-2xl md:text-3xl font-serif text-center lg:text-left">
                Branding
              </p>
            </div>

            {/* Right Side - Content */}
            <div className="space-y-8">
              {/* Quote */}
              <div className="text-center lg:text-left">
                <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-gray-800 italic mb-2">
                  "A brand is a voice, and a product is a souvenir."
                </p>
                <p className="text-lg md:text-xl text-gray-600 mb-4">- Lisa Gansky</p>
                <svg className="w-48 h-4 mx-auto lg:mx-0" viewBox="0 0 192 16" fill="none">
                  <path d="M0 8 Q48 0 96 8 T192 8" stroke="#3F51B5" strokeWidth="3" fill="none" strokeLinecap="round"/>
                </svg>
              </div>

              {/* Main Text */}
              <div className="space-y-6 text-gray-800 text-base md:text-lg leading-relaxed font-serif">
                <p>
                  A brand isn't just what you see - it's what you remember, what you carry home, and what you trust.
                </p>
                <p>
                  We shape brands that people remember, return to, and fall in love with.
                </p>
                
                <div>
                  <p className="font-semibold mb-3">V creates:</p>
                  <ul className="list-disc list-inside space-y-2 ml-4">
                    <li>Branding & Communication</li>
                    <li>Market Mapping</li>
                    <li>Content Management</li>
                    <li>Social Media Management</li>
                    <li>Rebranding</li>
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
            {/* Badge Icon - Top Right */}
            <div className="absolute top-0 right-0 opacity-60">
              <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="35" cy="35" r="25" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M25 35 L32 42 L45 28" stroke="#3F51B5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="35" cy="20" r="3" fill="#3F51B5"/>
                <circle cx="50" cy="25" r="2" fill="#3F51B5"/>
                <circle cx="50" cy="45" r="2" fill="#3F51B5"/>
                <circle cx="20" cy="45" r="2" fill="#3F51B5"/>
              </svg>
            </div>

            {/* Content Icon - Middle Right */}
            <div className="absolute top-1/2 right-20 opacity-60">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="15" y="10" width="15" height="15" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <rect x="15" y="30" width="15" height="15" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <circle cx="40" cy="17" r="8" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M35 40 L45 40 M40 35 L40 45" stroke="#3F51B5" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>

            {/* Community Icon - Bottom Left */}
            <div className="absolute bottom-0 left-0 opacity-60">
              <svg width="65" height="65" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="20" cy="25" r="8" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <circle cx="35" cy="25" r="8" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <circle cx="50" cy="25" r="8" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M12 40 Q20 35 28 40" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M27 40 Q35 35 43 40" stroke="#3F51B5" strokeWidth="2" fill="none"/>
                <path d="M42 40 Q50 35 58 40" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>

            {/* Hands Icon - Bottom Right */}
            <div className="absolute bottom-0 right-0 opacity-60">
              <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 40 Q25 30 30 40 Q35 30 40 40" stroke="#3F51B5" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <path d="M30 40 Q35 30 40 40 Q45 30 50 40" stroke="#3F51B5" strokeWidth="2" fill="none" strokeLinecap="round"/>
                <circle cx="35" cy="20" r="5" stroke="#3F51B5" strokeWidth="2" fill="none"/>
              </svg>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Branding;

