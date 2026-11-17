import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Calendar,
  Users,
  Bed,
  Wifi,
  Car,
  Coffee,
  Wind,
  MapPin,
  Phone,
  Mail,
  Star,
  CheckCircle,
  ArrowRight,
  LogIn,
  ChevronLeft,
  ChevronRight,
  Facebook,
  Instagram,
  Twitter,
  Youtube
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    roomType: 'standard',
  });

  const heroImages = [
    '/images/hotel_image_1.jpg',
    '/images/hotel_image_2.jpg',
    '/images/hotel_image_3.jpg',
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const roomTypes = [
    {
      id: 'standard',
      name: 'স্ট্যান্ডার্ড রুম',
      price: 150,
      features: ['WiFi', 'TV', 'AC'],
      image: '/images/hotel_image_1.jpg'
    },
    {
      id: 'deluxe',
      name: 'ডিলাক্স রুম',
      price: 200,
      features: ['WiFi', 'TV', 'Mini Bar', 'AC'],
      image: '/images/hotel_image_2.jpg'
    },
    {
      id: 'suite',
      name: 'ডিলাক্স স্যুট',
      price: 300,
      features: ['WiFi', 'TV', 'Mini Bar', 'Balcony', 'AC'],
      image: '/images/hotel_image_3.jpg'
    },
    {
      id: 'penthouse',
      name: 'পেন্টহাউস',
      price: 800,
      features: ['WiFi', 'TV', 'Mini Bar', 'Jacuzzi', 'Balcony', 'AC', 'Parking'],
      image: '/images/hotel_image_1.jpg'
    },
  ];

  const amenities = [
    { icon: Wifi, label: 'ফ্রি WiFi' },
    { icon: Car, label: 'পার্কিং' },
    { icon: Coffee, label: 'রেস্তোরাঁ' },
    { icon: Wind, label: 'AC' },
    { icon: Bed, label: 'আরামদায়ক বিছানা' },
  ];

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle booking logic here
    console.log('Booking submitted:', bookingData);
    alert('রিজার্ভেশন সফল হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।');
  };

  const selectedRoom = roomTypes.find(r => r.id === bookingData.roomType);

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 flex items-center justify-center cursor-pointer"
                style={{
                  borderRadius: '6px',
                  backgroundColor: '#13452D',
                  boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
                }}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <Building2 className="w-6 h-6" style={{ color: 'white' }} />
              </div>
              <div 
                className="cursor-pointer"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              >
                <span className="text-xl font-bold" style={{
                  background: 'linear-gradient(135deg, #134E31 0%, #5EBD94 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  গ্র্যান্ড হোটেলস
                </span>
                <p className="text-xs" style={{ color: '#8FB8A8' }}>আপনার স্বাগতম</p>
              </div>
            </div>
            
            {/* Menu Items */}
            <div className="hidden md:flex items-center gap-1">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 text-sm font-semibold transition-all duration-200 hover:text-[#5EBD94]"
                style={{ color: '#134E31' }}
              >
                হোম
              </a>
              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 text-sm font-semibold transition-all duration-200 hover:text-[#5EBD94]"
                style={{ color: '#134E31' }}
              >
                আমাদের সম্পর্কে
              </a>
              <a
                href="#rooms"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('rooms')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 text-sm font-semibold transition-all duration-200 hover:text-[#5EBD94]"
                style={{ color: '#134E31' }}
              >
                রুম
              </a>
              <a
                href="#packages"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('packages')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 text-sm font-semibold transition-all duration-200 hover:text-[#5EBD94]"
                style={{ color: '#134E31' }}
              >
                প্যাকেজ
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-4 py-2 text-sm font-semibold transition-all duration-200 hover:text-[#5EBD94]"
                style={{ color: '#134E31' }}
              >
                যোগাযোগ
              </a>
            </div>

            <button
              onClick={() => navigate('/login')}
              className="flex items-center gap-2 px-4 py-2 font-bold text-sm transition-all duration-300 hover:-translate-y-1"
              style={{
                borderRadius: '6px',
                backgroundColor: '#13452D',
                color: 'white',
                boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
              }}
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden sm:inline">অ্যাডমিন লগইন</span>
              <span className="sm:hidden">লগইন</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section with Image Slider */}
      <div id="home" className="relative min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Images Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                backgroundImage: `url(${image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            />
          ))}
          {/* Gradient Overlay - More Transparent */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#134E31]/40 via-[#134E31]/30 to-[#5EBD94]/40"></div>
          <div className="absolute inset-0 bg-black/15"></div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 rounded-full group"
          style={{ borderRadius: '50%' }}
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 flex items-center justify-center bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-all duration-200 rounded-full group"
          style={{ borderRadius: '50%' }}
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
        </button>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-black mb-4 drop-shadow-lg">
            আপনার স্বপ্নের ছুটি শুরু করুন
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 drop-shadow-md">
            আরামদায়ক রুম, অসাধারণ সেবা এবং অনন্য ও অতুলনিও অভিজ্ঞতা
          </p>
          <div className="flex items-center justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400 drop-shadow-lg" />
            ))}
            <span className="ml-2 text-lg font-bold drop-shadow-md">৪.৮ রেটিং</span>
          </div>
        </div>

        {/* Slider Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide ? 'w-8' : 'w-2'
              } h-2 rounded-full`}
              style={{
                backgroundColor: index === currentSlide ? 'white' : 'rgba(255, 255, 255, 0.5)',
                borderRadius: '6px'
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Booking Form */}
      <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20">
        <div className="bg-white p-8 shadow-2xl" style={{ borderRadius: '6px' }}>
          <h2 className="text-2xl font-bold mb-6 text-center" style={{ color: '#134E31' }}>
            এখনই বুক করুন
          </h2>
          <form onSubmit={handleBookingSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                <Calendar className="w-4 h-4 inline mr-2" />
                চেক-ইন
              </label>
              <input
                type="date"
                value={bookingData.checkIn}
                onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                <Calendar className="w-4 h-4 inline mr-2" />
                চেক-আউট
              </label>
              <input
                type="date"
                value={bookingData.checkOut}
                onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                required
                min={bookingData.checkIn}
                className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                <Users className="w-4 h-4 inline mr-2" />
                অতিথি
              </label>
              <input
                type="number"
                min="1"
                max="10"
                value={bookingData.guests}
                onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              />
            </div>
            <div>
              <label className="block text-sm font-bold mb-2" style={{ color: '#134E31' }}>
                <Bed className="w-4 h-4 inline mr-2" />
                রুম টাইপ
              </label>
              <select
                value={bookingData.roomType}
                onChange={(e) => setBookingData({ ...bookingData, roomType: e.target.value })}
                required
                className="w-full px-4 py-3 border-2 border-gray-200 text-sm font-medium transition-all duration-200 focus:outline-none focus:border-[#5EBD94] focus:ring-4 focus:ring-[#5EBD94]/10 bg-gray-50 focus:bg-white"
                style={{ borderRadius: '6px', color: '#134E31' }}
              >
                {roomTypes.map((room) => (
                  <option key={room.id} value={room.id}>{room.name}</option>
                ))}
              </select>
            </div>
            <div className="flex items-end">
              <button
                type="submit"
                className="w-full px-6 py-3 font-bold text-sm flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1"
                style={{
                  borderRadius: '6px',
                  backgroundColor: '#13452D',
                  color: 'white',
                  boxShadow: '0 10px 25px -5px rgba(19, 69, 45, 0.3)'
                }}
              >
                <ArrowRight className="w-5 h-5" />
                বুক করুন
              </button>
            </div>
          </form>
          {selectedRoom && (
            <div className="mt-4 p-4" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold" style={{ color: '#134E31' }}>
                  নির্বাচিত রুম: {selectedRoom.name}
                </span>
                <span className="text-lg font-black" style={{ color: '#134E31' }}>
                  ৳{selectedRoom.price}/রাত
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#134E31' }}>
          আমাদের সুবিধা
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {amenities.map((amenity, index) => {
            const IconComponent = amenity.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-white shadow-lg border border-gray-100 transition-all duration-200 hover:shadow-xl hover:-translate-y-1"
                style={{ borderRadius: '6px' }}
              >
                <div
                  className="w-16 h-16 flex items-center justify-center mx-auto mb-4"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: '#13452D'
                  }}
                >
                  <IconComponent className="w-8 h-8" style={{ color: 'white' }} />
                </div>
                <h3 className="font-bold text-sm" style={{ color: '#134E31' }}>{amenity.label}</h3>
              </div>
            );
          })}
        </div>
      </div>

      {/* Room Types Section */}
      <div id="rooms" className="bg-gray-50 py-16 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#134E31' }}>
            আমাদের রুম
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roomTypes.map((room) => (
              <div
                key={room.id}
                className="bg-white shadow-lg border border-gray-100 transition-all duration-200 hover:shadow-xl hover:-translate-y-2 overflow-hidden flex flex-col"
                style={{ borderRadius: '6px' }}
              >
                <div className="w-full h-48 overflow-hidden flex-shrink-0">
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-2 text-center" style={{ color: '#134E31' }}>
                    {room.name}
                  </h3>
                  <div className="text-center mb-4">
                    <span className="text-2xl font-black" style={{ color: '#134E31' }}>
                      ৳{room.price}
                    </span>
                    <span className="text-sm text-gray-500">/রাত</span>
                  </div>
                  <div className="space-y-2 mb-4 flex-1">
                    {room.features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="w-4 h-4" style={{ color: '#5EBD94' }} />
                        <span style={{ color: '#134E31' }}>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setBookingData({ ...bookingData, roomType: room.id })}
                    className="w-full px-4 py-2 font-bold text-sm transition-all duration-300 hover:-translate-y-1 mt-auto"
                    style={{
                      borderRadius: '6px',
                      backgroundColor: bookingData.roomType === room.id ? '#13452D' : 'rgba(94, 189, 148, 0.1)',
                      color: bookingData.roomType === room.id ? 'white' : '#134E31'
                    }}
                  >
                    {bookingData.roomType === room.id ? 'নির্বাচিত' : 'নির্বাচন করুন'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Packages Section */}
      <div id="packages" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-20">
        <div className="bg-white p-8 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <h2 className="text-3xl font-bold text-center mb-8" style={{ color: '#134E31' }}>
            বিশেষ প্যাকেজ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border-2 border-gray-200 hover:border-[#5EBD94] transition-all duration-200" style={{ borderRadius: '6px' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#134E31' }}>সাপ্তাহিক প্যাকেজ</h3>
              <p className="text-sm text-gray-600 mb-4">৭ রাতের জন্য বিশেষ ছাড়</p>
              <div className="text-2xl font-black mb-2" style={{ color: '#5EBD94' }}>২০% ছাড়</div>
            </div>
            <div className="p-6 border-2 border-gray-200 hover:border-[#5EBD94] transition-all duration-200" style={{ borderRadius: '6px' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#134E31' }}>হানিমুন প্যাকেজ</h3>
              <p className="text-sm text-gray-600 mb-4">বিশেষ দম্পতিদের জন্য</p>
              <div className="text-2xl font-black mb-2" style={{ color: '#5EBD94' }}>২৫% ছাড়</div>
            </div>
            <div className="p-6 border-2 border-gray-200 hover:border-[#5EBD94] transition-all duration-200" style={{ borderRadius: '6px' }}>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#134E31' }}>ব্যবসায়িক প্যাকেজ</h3>
              <p className="text-sm text-gray-600 mb-4">ব্যবসায়িক ভ্রমণের জন্য</p>
              <div className="text-2xl font-black mb-2" style={{ color: '#5EBD94' }}>১৫% ছাড়</div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-7xl mx-auto px-6 py-16 scroll-mt-20">
        <div className="bg-white p-8 shadow-lg border border-gray-100" style={{ borderRadius: '6px' }}>
          <h2 className="text-3xl font-bold text-center mb-8" style={{ color: '#134E31' }}>
            আমাদের সাথে যোগাযোগ করুন
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
              <MapPin className="w-8 h-8 mx-auto mb-3" style={{ color: '#5EBD94' }} />
              <h3 className="font-bold mb-2" style={{ color: '#134E31' }}>ঠিকানা</h3>
              <p className="text-sm text-gray-600">ধানমন্ডি, ঢাকা-১২০৫<br />বাংলাদেশ</p>
            </div>
            <div className="text-center p-6" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
              <Phone className="w-8 h-8 mx-auto mb-3" style={{ color: '#5EBD94' }} />
              <h3 className="font-bold mb-2" style={{ color: '#134E31' }}>ফোন</h3>
              <p className="text-sm text-gray-600">+880 2 1234-5678<br />+880 1712-345678</p>
            </div>
            <div className="text-center p-6" style={{ backgroundColor: 'rgba(94, 189, 148, 0.05)', borderRadius: '6px' }}>
              <Mail className="w-8 h-8 mx-auto mb-3" style={{ color: '#5EBD94' }} />
              <h3 className="font-bold mb-2" style={{ color: '#134E31' }}>ইমেইল</h3>
              <p className="text-sm text-gray-600">info@grandhotels.com<br />reservations@grandhotels.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 flex items-center justify-center"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: '#13452D',
                    boxShadow: '0 4px 15px rgba(19, 69, 45, 0.3)'
                  }}
                >
                  <Building2 className="w-7 h-7" style={{ color: 'white' }} />
                </div>
                <div>
                  <span className="text-xl font-bold">গ্র্যান্ড হোটেলস</span>
                  <p className="text-xs opacity-70">আপনার স্বাগতম</p>
                </div>
              </div>
              <p className="text-sm opacity-80 mb-4 leading-relaxed">
                বাংলাদেশের অন্যতম সেরা হোটেল। আমরা আপনাকে অসাধারণ সেবা এবং আরামদায়ক অভিজ্ঞতা প্রদান করি।
              </p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#13452D';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#13452D';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#13452D';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 flex items-center justify-center transition-all duration-200 hover:scale-110"
                  style={{
                    borderRadius: '6px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#13452D';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)';
                  }}
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#5EBD94' }}>দ্রুত লিংক</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    আমাদের সম্পর্কে
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    রুম ও সুবিধা
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    রেস্তোরাঁ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    ইভেন্ট ও মিটিং
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    গ্যালারি
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    ব্লগ
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#5EBD94' }}>সেবা</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    রুম সার্ভিস
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    স্পা ও ওয়েলনেস
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    ফিটনেস সেন্টার
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    কনসিয়ার্জ সার্ভিস
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    ট্রান্সপোর্টেশন
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200 inline-flex items-center gap-2">
                    <ArrowRight className="w-3 h-3" />
                    পার্কিং
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#5EBD94' }}>যোগাযোগ</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#5EBD94' }} />
                  <span className="text-sm opacity-80 leading-relaxed">
                    ধানমন্ডি, ঢাকা-১২০৫<br />বাংলাদেশ
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0" style={{ color: '#5EBD94' }} />
                  <a href="tel:+880212345678" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                    +880 2 1234-5678
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 flex-shrink-0" style={{ color: '#5EBD94' }} />
                  <a href="tel:+8801712345678" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                    +880 1712-345678
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0" style={{ color: '#5EBD94' }} />
                  <a href="mailto:info@grandhotels.com" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                    info@grandhotels.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 flex-shrink-0" style={{ color: '#5EBD94' }} />
                  <a href="mailto:reservations@grandhotels.com" className="text-sm opacity-80 hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                    reservations@grandhotels.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-sm opacity-70 text-center md:text-left">
                © ২০২৪ গ্র্যান্ড হোটেলস। সর্বস্বত্ব সংরক্ষিত।
              </p>
              <div className="flex items-center gap-6 text-sm opacity-70">
                <a href="#" className="hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                  গোপনীয়তা নীতি
                </a>
                <a href="#" className="hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                  ব্যবহারের শর্তাবলী
                </a>
                <a href="#" className="hover:opacity-100 hover:text-[#5EBD94] transition-colors duration-200">
                  কুকি নীতি
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

