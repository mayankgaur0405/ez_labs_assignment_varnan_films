import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Email validation function
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form before submission
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const API_ENDPOINT = 'https://vernanbackend.ezlab.in/api/contact-us/';
      
      const requestBody = {
        name: formData.name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        message: formData.message.trim()
      };

      console.log('Submitting form data:', requestBody);

      const response = await fetch(API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      console.log('Response status:', response.status);
      console.log('Response ok:', response.ok);

      // Accept any 2xx status code as success (200, 201, etc.)
      if (response.ok) {
        const data = await response.json();
        console.log('Success response:', data);
        setSubmitStatus('success');
        // Reset form after successful submission
        setFormData({ name: '', email: '', phone: '', message: '' });
        setErrors({});
      } else {
        // Try to get error message from response
        let errorMessage = 'Something went wrong. Please try again.';
        try {
          const errorData = await response.json();
          console.error('Error response:', errorData);
          if (errorData.message || errorData.error) {
            errorMessage = errorData.message || errorData.error;
          }
        } catch (e) {
          console.error('Could not parse error response:', e);
        }
        setSubmitStatus('error');
        console.error('API Error - Status:', response.status, 'Message:', errorMessage);
      }
    } catch (error) {
      console.error('Network/Request Error:', error);
      console.error('Error details:', error.message);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Mandala - Top Right */}
      <div className="absolute top-0 right-0 w-64 h-64 opacity-20 hidden lg:block">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="90" stroke="#F0A89B" strokeWidth="2" fill="none"/>
          <path d="M100 10 Q150 50 100 90 Q50 50 100 10" stroke="#F0A89B" strokeWidth="1.5" fill="none"/>
          <path d="M100 110 Q150 150 100 190 Q50 150 100 110" stroke="#F0A89B" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>

      {/* Decorative Mandala - Bottom Left */}
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-20 hidden lg:block">
        <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="90" stroke="#F0A89B" strokeWidth="2" fill="none"/>
          <path d="M10 100 Q50 150 90 100 Q50 50 10 100" stroke="#F0A89B" strokeWidth="1.5" fill="none"/>
          <path d="M110 100 Q150 50 190 100 Q150 150 110 100" stroke="#F0A89B" strokeWidth="1.5" fill="none"/>
        </svg>
      </div>

      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <p className="text-gray-800 text-base md:text-lg leading-relaxed">
              Whether you have an idea, a question, or simply want to explore how V can work together, 
              V're just a message away.
            </p>
            <p className="text-gray-800 text-base md:text-lg font-medium">
              Let's catch up over coffee.
            </p>
            <p className="text-gray-800 text-base md:text-lg italic">
              Great stories always begin with a good conversation
            </p>
          </div>

          {/* Right Side - Contact Form */}
          <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
              Join the Story
            </h2>
            <p className="text-gray-600 mb-6">
              Ready to bring your vision to life? Let's talk.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your name*"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-red focus:border-transparent transition-colors ${
                    errors.name ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your email*"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-red focus:border-transparent transition-colors ${
                    errors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                )}
              </div>

              <div>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-red focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Your message*"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-red focus:border-transparent resize-none transition-colors ${
                    errors.message ? 'border-red-500' : 'border-gray-300'
                  }`}
                ></textarea>
                {errors.message && (
                  <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-orange-red text-white px-6 py-3 rounded-lg font-medium hover:bg-opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  'Submit'
                )}
              </button>

              {submitStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-700 text-center font-medium">Form Submitted</p>
                </div>
              )}
              {submitStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-700 text-center">Something went wrong. Please try again.</p>
                </div>
              )}
            </form>

            {/* Contact Information */}
            <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-center gap-4 text-gray-700">
              <span>vernita@varnanfilms.co.in</span>
              <span className="hidden sm:inline">|</span>
              <span>+91 98736 84567</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
