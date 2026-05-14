import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, MapPin, Clock, Award, Users, Star, 
  Instagram, Facebook, Youtube, ChevronLeft, ChevronRight, 
  Calendar, ArrowRight, Heart 
} from 'lucide-react';

interface Service {
  id: number;
  title: string;
  description: string;
  image: string;
  duration: string;
  price: string;
}

interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "HydraFacial & Deep Cleansing",
    description: "Advanced 6-step facial that cleanses, extracts, and hydrates skin using patented technology for instant glow.",
    image: "/images/treatment1.jpg",
    duration: "60 min",
    price: "₹4,500"
  },
  {
    id: 2,
    title: "Laser Hair Removal",
    description: "Painless permanent hair reduction using latest diode laser technology. Safe for all skin types.",
    image: "/images/laser.jpg",
    duration: "45 min",
    price: "₹3,200"
  },
  {
    id: 3,
    title: "Chemical Peels & Skin Resurfacing",
    description: "Customized peels for pigmentation, acne scars, fine lines, and uneven skin tone.",
    image: "/images/facial.jpg",
    duration: "45 min",
    price: "₹5,000"
  },
  {
    id: 4,
    title: "Botox & Dermal Fillers",
    description: "Expert anti-aging injectables by Dr. Narendra Sharma to reduce wrinkles and restore volume.",
    image: "/images/before-after.jpg",
    duration: "30 min",
    price: "₹12,000"
  },
  {
    id: 5,
    title: "PRP Vampire Facial & Hair Therapy",
    description: "Natural rejuvenation using your own platelet rich plasma for skin and hair restoration.",
    image: "/images/hero-woman.jpg",
    duration: "75 min",
    price: "₹8,500"
  },
  {
    id: 6,
    title: "Body Contouring & Skin Tightening",
    description: "Advanced RF and ultrasound treatments for cellulite reduction and body sculpting.",
    image: "/images/hero-clinic.jpg",
    duration: "60 min",
    price: "₹7,500"
  }
];

const academyCourses = [
  {
    id: 1,
    title: "Diploma in Medical Aesthetics",
    duration: "6 Months",
    students: "25 Seats",
    fee: "₹1,25,000",
    description: "Comprehensive training in injectables, lasers, chemical peels and advanced skincare.",
    image: "/images/students.jpg"
  },
  {
    id: 2,
    title: "Certificate in Cosmetology",
    duration: "3 Months",
    students: "20 Seats",
    fee: "₹65,000",
    description: "Master facial techniques, makeup artistry, hair treatments and salon management.",
    image: "/images/academy.jpg"
  },
  {
    id: 3,
    title: "Advanced Botox & Fillers Training",
    duration: "4 Weeks",
    students: "12 Seats",
    fee: "₹45,000",
    description: "Hands-on training with live models under the guidance of Dr. Narendra Sharma.",
    image: "/images/founder.jpg"
  },
  {
    id: 4,
    title: "Laser & IPL Certification",
    duration: "6 Weeks",
    students: "15 Seats",
    fee: "₹55,000",
    description: "Complete laser safety and operation training with certification upon completion.",
    image: "/images/laser.jpg"
  }
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Sharma",
    role: "Software Engineer",
    text: "The HydraFacial transformed my skin completely. Dr. Narendra's expertise is unmatched. I feel 10 years younger!",
    rating: 5,
    image: "/images/hero-woman.jpg"
  },
  {
    id: 2,
    name: "Rahul Kapoor",
    role: "Business Owner",
    text: "Completed the Advanced Botox training at the academy. The practical sessions were incredible. Highly recommended!",
    rating: 5,
    image: "/images/students.jpg"
  },
  {
    id: 3,
    name: "Ananya Patel",
    role: "Homemaker",
    text: "My laser hair removal sessions were painless and effective. The staff is so caring and professional. 5 stars!",
    rating: 5,
    image: "/images/facial.jpg"
  },
  {
    id: 4,
    name: "Vikram Singh",
    role: "Doctor",
    text: "The PRP treatment for my hair gave amazing results in just 3 sessions. The clinic maintains the highest standards.",
    rating: 5,
    image: "/images/founder.jpg"
  }
];

const galleryImages: GalleryImage[] = [
  { id: 1, src: "/images/treatment1.jpg", alt: "Advanced Facial Treatment", category: "Treatments" },
  { id: 2, src: "/images/laser.jpg", alt: "Laser Hair Removal", category: "Treatments" },
  { id: 3, src: "/images/facial.jpg", alt: "Gold Facial", category: "Treatments" },
  { id: 4, src: "/images/before-after.jpg", alt: "Skin Transformation", category: "Results" },
  { id: 5, src: "/images/academy.jpg", alt: "Training Session", category: "Academy" },
  { id: 6, src: "/images/students.jpg", alt: "Graduation Day", category: "Academy" },
  { id: 7, src: "/images/hero-clinic.jpg", alt: "Our Luxurious Clinic", category: "Clinic" },
  { id: 8, src: "/images/founder.jpg", alt: "Dr. Narendra Sharma", category: "Team" },
];

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Auto rotate testimonials
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleBookNow = () => {
    setIsBookingModalOpen(true);
    setIsSubmitted(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    
    // Simulate API call
    setTimeout(() => {
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
        setIsBookingModalOpen(false);
        setFormData({
          name: '', phone: '', email: '', service: '', date: '', message: ''
        });
        setIsSubmitted(false);
      }, 2500);
    }, 1200);
  };

  const openWhatsApp = () => {
    const message = "Hello Miracle Aesthetic! I'd like to book an appointment. ";
    window.open(`https://wa.me/918108755396?text=${encodeURIComponent(message)}`, '_blank');
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="bg-[#fffaf5] text-[#2c2c2c] overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md z-50 border-b border-[#d4af37]/20">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#d4af37] to-[#b8972e] rounded-full flex items-center justify-center text-white font-serif text-3xl shadow-lg">
              M
            </div>
            <div>
              <div className="font-serif text-3xl tracking-tighter font-medium text-[#2c2c2c]">MIRACLE</div>
              <div className="text-[10px] text-[#d4af37] -mt-1 tracking-[2px] font-medium">AESTHETICS</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10 text-sm uppercase tracking-widest font-medium">
            <button onClick={() => scrollToSection('home')} className="hover:text-[#d4af37] transition-colors">HOME</button>
            <button onClick={() => scrollToSection('about')} className="hover:text-[#d4af37] transition-colors">ABOUT</button>
            <button onClick={() => scrollToSection('services')} className="hover:text-[#d4af37] transition-colors">SERVICES</button>
            <button onClick={() => scrollToSection('academy')} className="hover:text-[#d4af37] transition-colors">ACADEMY</button>
            <button onClick={() => scrollToSection('gallery')} className="hover:text-[#d4af37] transition-colors">GALLERY</button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-[#d4af37] transition-colors">TESTIMONIALS</button>
            <button onClick={() => scrollToSection('contact')} className="hover:text-[#d4af37] transition-colors">CONTACT</button>
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleBookNow}
              className="hidden md:flex items-center gap-2 bg-[#2c2c2c] text-white px-8 py-3.5 rounded-full text-sm tracking-widest hover:bg-[#d4af37] hover:text-[#2c2c2c] transition-all duration-300"
            >
              BOOK APPOINTMENT
              <Calendar className="w-4 h-4" />
            </motion.button>
            
            <button 
              onClick={openWhatsApp}
              className="flex items-center justify-center w-11 h-11 bg-[#25D366] text-white rounded-full hover:bg-[#20ba5a] transition-colors"
              title="Chat on WhatsApp"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.485-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.355l-.14-.083-5.474 1.43 1.45-5.304-.088-.14a9.827 9.827 0 01-1.356-5.037c0-5.45 4.436-9.887 9.888-9.887 2.64 0 5.122 1.03 6.986 2.895a9.825 9.825 0 012.893 6.985c0 5.45-4.437 9.886-9.888 9.886z"/>
              </svg>
            </button>

            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden w-11 h-11 flex items-center justify-center text-[#2c2c2c]"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-t"
            >
              <div className="px-6 py-8 flex flex-col gap-6 text-lg">
                {['home', 'about', 'services', 'academy', 'gallery', 'testimonials', 'contact'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className="text-left uppercase tracking-widest text-sm hover:text-[#d4af37] transition-colors py-1"
                  >
                    {section === 'home' ? 'HOME' : section.toUpperCase()}
                  </button>
                ))}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={handleBookNow}
                  className="mt-4 w-full bg-[#2c2c2c] text-white py-4 rounded-2xl text-sm tracking-[1px]"
                >
                  BOOK CONSULTATION
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      <section id="home" className="relative min-h-screen flex items-center pt-20">
        <div className="absolute inset-0 bg-[url('/images/hero-clinic.jpg')] bg-cover bg-center">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60"></div>
        </div>
        
        <div className="relative max-w-5xl mx-auto px-6 pt-16 pb-24 z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs tracking-[3px] px-6 py-2.5 rounded-full border border-white/30 mb-6 backdrop-blur-sm">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
                EST. 15 YEARS AGO • BY DR. NARENDRA SHARMA
              </div>
              
              <h1 className="text-6xl md:text-7xl font-serif leading-[1.05] text-white tracking-tighter mb-6">
                YOUR BEAUTY.<br />OUR EXPERTISE.
              </h1>
              
              <p className="text-xl text-white/90 max-w-md mb-10">
                Premium aesthetic treatments and professional training at Miracle Beauty Centre &amp; Academy. 
                Experience transformation with 15 years of trusted excellence.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('services')}
                className="group flex items-center gap-3 bg-white text-[#2c2c2c] px-10 py-5 rounded-3xl font-medium text-lg hover:bg-[#d4af37] hover:text-white transition-all"
              >
                EXPLORE TREATMENTS
                <ArrowRight className="group-hover:translate-x-1 transition" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBookNow}
                className="flex items-center gap-3 border-2 border-white text-white px-9 py-5 rounded-3xl font-medium hover:bg-white hover:text-[#2c2c2c] transition-all"
              >
                BOOK YOUR TRANSFORMATION
              </motion.button>
            </div>

            <div className="mt-16 flex items-center gap-12 text-white/80 text-sm">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-4">
                  <div className="w-7 h-7 bg-white/30 backdrop-blur rounded-full border-2 border-white flex items-center justify-center text-[10px]">✦</div>
                  <div className="w-7 h-7 bg-white/30 backdrop-blur rounded-full border-2 border-white flex items-center justify-center text-[10px]">✦</div>
                </div>
                <div>5000+<br /><span className="text-xs">Happy Clients</span></div>
              </div>
              <div className="h-9 w-px bg-white/30"></div>
              <div>15+ Years<br /><span className="text-xs">of Mastery</span></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 flex flex-col items-center text-white/70 text-xs tracking-widest"
        >
          SCROLL TO DISCOVER
          <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/60 to-transparent mt-3"></div>
        </motion.div>

        {/* Floating WhatsApp */}
        <motion.button
          onClick={openWhatsApp}
          whileHover={{ scale: 1.1, rotate: 12 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-3xl shadow-2xl flex items-center gap-3 hover:shadow-[0_0_30px_#25D366] transition-all group"
        >
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.485-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.355l-.14-.083-5.474 1.43 1.45-5.304-.088-.14a9.827 9.827 0 01-1.356-5.037c0-5.45 4.436-9.887 9.888-9.887 2.64 0 5.122 1.03 6.986 2.895a9.825 9.825 0 012.893 6.985c0 5.45-4.437 9.886-9.888 9.886z"/>
            </svg>
          </div>
          <div className="hidden md:block text-sm font-medium pr-2">Chat on WhatsApp</div>
        </motion.button>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-12 gap-16 items-center">
            <div className="md:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
              >
                <div className="uppercase text-[#d4af37] text-sm tracking-[3px] mb-4 font-medium">MEET THE EXPERT</div>
                <h2 className="font-serif text-6xl leading-none tracking-tighter mb-8 text-[#2c2c2c]">
                  DR. NARENDRA<br />SHARMA
                </h2>
                <div className="flex items-center gap-4 mb-8">
                  <div className="px-5 py-1 bg-[#fff1e6] text-[#d4af37] text-sm rounded-full flex items-center gap-2">
                    <Award className="w-4 h-4" /> 15 YEARS EXPERIENCE
                  </div>
                  <div className="px-5 py-1 bg-[#f0f7f0] text-emerald-700 text-sm rounded-full flex items-center gap-2">
                    <Users className="w-4 h-4" /> 5000+ CLIENTS
                  </div>
                </div>
                
                <div className="prose text-lg leading-relaxed text-[#444]">
                  With over 15 years dedicated to the art and science of aesthetic medicine, Dr. Narendra Sharma founded Miracle Aesthetic Beauty Centre &amp; Academy with a vision to bring world-class beauty solutions and training to our community.
                  <br /><br />
                  A passionate educator and practitioner, Dr. Sharma combines cutting-edge technology with time-honored techniques to deliver natural, beautiful results that enhance your unique features.
                </div>
                
                <div className="mt-10 flex items-center gap-6">
                  <div>
                    <div className="text-xs tracking-widest text-[#d4af37]">CERTIFIED IN</div>
                    <div className="flex gap-5 mt-3 text-sm">
                      <div className="flex items-center gap-1.5"><Heart className="text-rose-400" />AESTHETICS</div>
                      <div className="flex items-center gap-1.5"><Star className="text-amber-400" />COSMETOLOGY</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="md:col-span-7 relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#d4af37]/10"
              >
                <img 
                  src="/images/founder.jpg" 
                  alt="Dr. Narendra Sharma" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-10">
                  <div className="text-white/90 text-sm flex items-center gap-3">
                    <div className="w-px h-6 bg-white"></div>
                    FOUNDER &amp; MEDICAL DIRECTOR
                  </div>
                </div>
              </motion.div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 bg-white p-8 rounded-3xl shadow-xl border border-[#d4af37]/10 max-w-[220px]">
                <div className="flex gap-4 items-center">
                  <div className="text-6xl font-serif text-[#d4af37]">15</div>
                  <div className="leading-none text-xl font-medium">YEARS OF<br />EXCELLENCE IN<br />AESTHETIC MEDICINE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 bg-[#fffaf5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-[#d4af37] uppercase tracking-[4px] text-sm mb-3">SIGNATURE TREATMENTS</div>
            <h2 className="font-serif text-6xl tracking-tight">Beauty Centre Services</h2>
            <p className="max-w-md mx-auto mt-4 text-lg text-[#555]">Personalized aesthetic treatments performed by skilled professionals using state-of-the-art equipment</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -12 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-[#d4af37]/30 flex flex-col h-full"
              >
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                  />
                  <div className="absolute top-6 right-6 bg-white/90 text-[#2c2c2c] text-xs font-mono px-4 py-2.5 rounded-2xl backdrop-blur">
                    {service.duration}
                  </div>
                </div>
                
                <div className="p-8 flex-1 flex flex-col">
                  <div className="font-medium text-2xl leading-none mb-4 tracking-tight">{service.title}</div>
                  <p className="text-[#555] flex-1 leading-relaxed text-[15px]">{service.description}</p>
                  
                  <div className="pt-8 mt-auto border-t flex items-end justify-between">
                    <div>
                      <div className="text-xs text-[#d4af37] tracking-widest">STARTING AT</div>
                      <div className="text-4xl font-serif text-[#2c2c2c]">{service.price}</div>
                    </div>
                    <motion.button 
                      onClick={handleBookNow}
                      className="flex items-center justify-center w-12 h-12 bg-[#2c2c2c] hover:bg-[#d4af37] text-white rounded-2xl transition-colors group-hover:rotate-12"
                    >
                      <ArrowRight />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ACADEMY */}
      <section id="academy" className="py-24 bg-white border-t border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-x-16 items-center">
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <div className="uppercase text-xs tracking-[3px] text-rose-500 mb-2">WORLD CLASS TRAINING</div>
                <h2 className="font-serif text-[52px] leading-none tracking-[-1px] mb-8">Miracle Academy</h2>
                
                <p className="text-xl text-[#444] max-w-sm">
                  Learn from one of the most respected names in aesthetics. 
                  Our hands-on programs prepare you for a successful career in beauty and medical aesthetics.
                </p>
                
                <div className="mt-10 flex items-center gap-3 text-sm">
                  <div className="px-6 py-3 bg-black text-white rounded-3xl flex items-center gap-2">
                    <Award className="w-4 h-4" /> CERTIFIED COURSES
                  </div>
                  <div className="px-6 py-3 border border-black/30 rounded-3xl">LIVE MODELS • SMALL BATCHES</div>
                </div>
                
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="mt-12 flex items-center gap-3 group text-sm tracking-widest"
                >
                  ENQUIRE ABOUT TRAINING 
                  <div className="w-8 h-px bg-black group-hover:w-12 transition-all"></div>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 mt-12 lg:mt-0">
              <div className="grid md:grid-cols-2 gap-6">
                {academyCourses.map((course, index) => (
                  <motion.div 
                    key={course.id}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * index }}
                    className="bg-[#fffaf5] group border border-transparent hover:border-[#d4af37] rounded-3xl p-8 flex flex-col transition-all hover:-translate-y-1"
                  >
                    <img src={course.image} alt={course.title} className="w-full h-44 object-cover rounded-2xl mb-8" />
                    
                    <div className="font-medium text-2xl tracking-tight mb-3 leading-tight">{course.title}</div>
                    
                    <div className="flex justify-between text-sm mb-6 text-[#666]">
                      <div>{course.duration}</div>
                      <div className="font-mono">{course.students}</div>
                    </div>
                    
                    <p className="text-[#555] text-[15px] flex-1 leading-relaxed mb-8">{course.description}</p>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-[#d4af37]/20 mt-auto">
                      <div className="text-xs text-[#d4af37]">COURSE FEE</div>
                      <div className="font-serif text-3xl text-[#2c2c2c]">{course.fee}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery" className="py-24 bg-[#fffaf5]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="uppercase text-xs tracking-widest text-[#d4af37]">CAPTURED MOMENTS</div>
              <h2 className="font-serif text-6xl tracking-tighter">Our Gallery</h2>
            </div>
            <div className="text-[#777] max-w-xs mt-4 md:mt-0">
              Glimpses of our luxurious facility, satisfied clients, and successful students at the academy.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.04 }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(image)}
                className="group relative aspect-[4/3] overflow-hidden rounded-3xl cursor-pointer shadow-md"
              >
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="text-xs uppercase tracking-widest opacity-75">{image.category}</div>
                  <div className="text-lg leading-none font-medium mt-1 pr-8">{image.alt}</div>
                </div>
                <div className="absolute top-6 right-6 bg-white/90 text-black text-[10px] px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-all">VIEW FULL</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="testimonials" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-[#fffaf5] rounded-3xl text-sm text-[#d4af37]">
              <Star className="fill-current" /> REAL STORIES • REAL RESULTS
            </div>
            <h2 className="font-serif text-6xl mt-6 tracking-tighter">Loved by our clients and students</h2>
          </div>

          <div className="relative bg-[#fffaf5] rounded-3xl px-10 md:px-16 py-16 max-w-4xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col md:flex-row gap-12 items-start"
              >
                <div className="w-24 h-24 md:w-40 md:h-40 rounded-3xl overflow-hidden flex-shrink-0 ring-8 ring-white">
                  <img 
                    src={testimonials[currentTestimonial].image} 
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover" 
                  />
                </div>
                
                <div className="flex-1">
                  <div className="flex mb-8">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-5 h-5 ${i < testimonials[currentTestimonial].rating ? 'text-[#d4af37] fill-[#d4af37]' : 'text-gray-200'}`} 
                      />
                    ))}
                  </div>
                  
                  <div className="text-2xl md:text-[28px] leading-tight font-light tracking-[-0.02em] mb-10 text-[#333]">
                    “{testimonials[currentTestimonial].text}”
                  </div>
                  
                  <div>
                    <div className="font-medium text-xl">{testimonials[currentTestimonial].name}</div>
                    <div className="text-[#d4af37] text-sm tracking-wider">{testimonials[currentTestimonial].role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="flex justify-between items-center mt-12">
              <div className="flex gap-3">
                <button 
                  onClick={prevTestimonial}
                  className="w-14 h-14 border border-[#d4af37]/30 rounded-2xl flex items-center justify-center hover:bg-white active:bg-[#d4af37] active:text-white transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button 
                  onClick={nextTestimonial}
                  className="w-14 h-14 border border-[#d4af37]/30 rounded-2xl flex items-center justify-center hover:bg-white active:bg-[#d4af37] active:text-white transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
              
              <div className="flex items-center gap-2 text-xs font-mono text-[#999]">
                {String(currentTestimonial + 1).padStart(2, '0')}<span className="text-2xl text-[#d4af37]/70">/</span>{String(testimonials.length).padStart(2, '0')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="bg-[#2c2c2c] py-16 text-white">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-14 px-6">
          {[
            { number: "15", label: "YEARS OF EXPERTISE" },
            { number: "5200", label: "TRANSFORMED LIVES" },
            { number: "87", label: "CERTIFIED STUDENTS" },
            { number: "98", label: "% CLIENT SATISFACTION" },
          ].map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="font-serif text-7xl text-[#d4af37] mb-2 tracking-tighter">{stat.number}</div>
              <div className="uppercase text-xs tracking-[2px] text-white/60 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CONTACT */}
      <section id="contact" className="pt-24 pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-16">
            <div className="md:col-span-3">
              <div className="max-w-lg">
                <div className="text-[#d4af37] text-xs tracking-[4px] mb-4">GET IN TOUCH</div>
                <h2 className="font-serif text-6xl tracking-[-1.5px] leading-none mb-8">Begin Your<br />Beauty Journey</h2>
                <p className="text-lg text-[#555]">Our team is ready to answer your questions and help you choose the perfect treatment or course for your goals.</p>
              </div>
              
              <div className="mt-16 space-y-8">
                <div className="flex gap-6">
                  <div className="mt-1">
                    <Phone className="text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-medium text-xl">+91 81087 55396</div>
                    <a href="tel:8108755396" className="text-sm text-[#777] hover:text-black">Call or WhatsApp us</a>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="mt-1">
                    <MapPin className="text-[#d4af37]" />
                  </div>
                  <div>
                    <div className="font-medium">Miracle Aesthetic Beauty Centre</div>
                    <div className="text-sm text-[#666]">Near City Mall, MG Road, Pune, Maharashtra</div>
                    <div className="text-xs text-[#999] mt-1">Open 10:00 AM – 8:00 PM (Mon-Sat)</div>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="mt-1">
                    <Clock className="text-[#d4af37]" />
                  </div>
                  <div className="text-sm leading-relaxed text-[#555]">
                    Academy Enquiries: <span className="font-medium">academy@miracleaesthetic.in</span><br />
                    Clinic Bookings: <span className="font-medium">info@miracleaesthetic.in</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <form onSubmit={handleSubmit} className="bg-[#fffaf5] p-8 md:p-10 rounded-3xl">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs tracking-widest mb-2 text-[#777]">YOUR NAME</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white border border-transparent focus:border-[#d4af37] rounded-2xl px-6 py-4 outline-none text-lg placeholder:text-[#aaa]"
                      placeholder="Aarav Patel"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-widest mb-2 text-[#777]">PHONE</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white border border-transparent focus:border-[#d4af37] rounded-2xl px-6 py-4 outline-none placeholder:text-[#aaa]"
                        placeholder="8108755396"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest mb-2 text-[#777]">EMAIL</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full bg-white border border-transparent focus:border-[#d4af37] rounded-2xl px-6 py-4 outline-none placeholder:text-[#aaa]"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs tracking-widest mb-2 text-[#777]">INTERESTED IN</label>
                    <select 
                      name="service" 
                      value={formData.service} 
                      onChange={handleInputChange}
                      required
                      className="w-full bg-white border border-transparent focus:border-[#d4af37] rounded-2xl px-6 py-[18px] outline-none text-base"
                    >
                      <option value="">Select a service or course</option>
                      {services.map(s => (
                        <option key={s.id} value={s.title}>{s.title}</option>
                      ))}
                      {academyCourses.map(c => (
                        <option key={c.id} value={c.title}>{c.title}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs tracking-widest mb-2 text-[#777]">PREFERRED DATE</label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-white border border-transparent focus:border-[#d4af37] rounded-2xl px-6 py-4 outline-none"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs tracking-widest mb-2 text-[#777]">HOW CAN WE HELP YOU?</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full resize-y bg-white border border-transparent focus:border-[#d4af37] rounded-3xl px-6 py-4 outline-none"
                      placeholder="I would like to know more about the HydraFacial treatment..."
                    ></textarea>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  className="mt-8 w-full py-5 bg-[#2c2c2c] hover:bg-black active:bg-[#111] text-white text-sm tracking-[1.5px] rounded-3xl transition-colors flex items-center justify-center gap-3"
                >
                  SEND MESSAGE 
                  <ArrowRight className="w-4" />
                </motion.button>
                
                <div className="text-center text-[10px] text-[#999] mt-6 tracking-widest">WE RESPECT YOUR TIME • RESPONSE IN &lt; 2 HOURS</div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111] text-white/80 pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-12 gap-y-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 text-white mb-6">
              <div className="w-10 h-10 bg-[#d4af37] text-[#111] rounded-2xl flex items-center justify-center text-4xl font-serif">M</div>
              <div className="font-serif text-4xl tracking-tighter">MIRACLE</div>
            </div>
            
            <p className="max-w-xs text-white/60 text-[15px]">
              Transforming beauty and empowering careers through excellence in aesthetic medicine and education since 2010.
            </p>
            
            <div className="flex gap-5 mt-10">
              <a href="#" className="hover:text-[#d4af37] transition-colors"><Instagram size={21} /></a>
              <a href="#" className="hover:text-[#d4af37] transition-colors"><Facebook size={21} /></a>
              <a href="#" className="hover:text-[#d4af37] transition-colors"><Youtube size={21} /></a>
            </div>
            
            <div className="mt-16 text-xs text-white/40">© {new Date().getFullYear()} Miracle Aesthetic Beauty Centre &amp; Academy. All Rights Reserved.</div>
          </div>
          
          <div className="md:col-span-3">
            <div className="uppercase text-xs text-[#d4af37] mb-7 tracking-widest">QUICK LINKS</div>
            <div className="space-y-4 text-sm">
              {['Our Story', 'Treatments', 'Academy Courses', 'Success Stories', 'Book Consultation'].map(link => (
                <a key={link} href="#" className="block hover:text-white transition-colors">{link}</a>
              ))}
            </div>
          </div>
          
          <div className="md:col-span-4">
            <div className="uppercase text-xs text-[#d4af37] mb-7 tracking-widest">VISIT US</div>
            
            <div className="text-white text-[15px] leading-snug">
              Shop No. 4, 2nd Floor,<br />
              Kumar Pinnacle,<br />
              MG Road, Camp,<br />
              Pune - 411001, Maharashtra
            </div>
            
            <div className="mt-8 text-xs leading-relaxed text-white/60">
              Phone: <a href="tel:+918108755396" className="hover:text-white">+91 81087 55396</a><br />
              Email: <a href="mailto:info@miracleaesthetic.in" className="hover:text-white">info@miracleaesthetic.in</a>
            </div>
            
            <div onClick={openWhatsApp} className="mt-8 inline-flex items-center gap-3 text-xs bg-white/10 hover:bg-white/15 px-6 py-4 rounded-3xl cursor-pointer transition-colors">
              <div className="text-emerald-400">↗</div>
              <div>INSTANT CHAT ON WHATSAPP</div>
            </div>
          </div>
        </div>
        
        <div className="text-center text-[10px] text-white/30 mt-20 border-t border-white/10 pt-8">
          Designed with passion for the most discerning clientele • Proudly made in India
        </div>
      </footer>

      {/* GALLERY MODAL */}
      <AnimatePresence>
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-[100] flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)}
                className="absolute -top-4 -right-4 bg-white text-black w-10 h-10 rounded-full flex items-center justify-center shadow-xl z-10"
              >
                ✕
              </button>
              
              <img 
                src={selectedImage.src} 
                alt={selectedImage.alt} 
                className="rounded-3xl max-h-[82vh] w-auto mx-auto object-contain shadow-2xl" 
              />
              
              <div className="text-center text-white/70 text-sm mt-6 tracking-wide">{selectedImage.alt}</div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOOKING MODAL */}
      <AnimatePresence>
        {isBookingModalOpen && (
          <div className="fixed inset-0 bg-black/70 z-[110] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.02, duration: 0.4 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden"
            >
              {!isSubmitted ? (
                <>
                  <div className="px-8 pt-8 pb-6 border-b">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[#d4af37] tracking-[2px] text-xs">CONFIRMED APPOINTMENT</div>
                        <div className="text-4xl font-serif tracking-tight mt-1">Book Your Slot</div>
                      </div>
                      <button onClick={() => setIsBookingModalOpen(false)} className="text-4xl leading-none text-[#999] hover:text-black">×</button>
                    </div>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs text-gray-500 block mb-2">FULL NAME</label>
                        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required placeholder="Enter name" className="w-full border border-gray-200 focus:border-[#d4af37] rounded-2xl px-5 py-3.5 text-sm" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 block mb-2">PHONE NUMBER</label>
                        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required placeholder="8108755396" className="w-full border border-gray-200 focus:border-[#d4af37] rounded-2xl px-5 py-3.5 text-sm" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-xs text-gray-500 block mb-2">EMAIL ADDRESS</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="your@email.com" className="w-full border border-gray-200 focus:border-[#d4af37] rounded-2xl px-5 py-3.5 text-sm" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs text-gray-500 block mb-2">SERVICE</label>
                        <select name="service" value={formData.service} onChange={handleInputChange} required className="w-full border border-gray-200 focus:border-[#d4af37] rounded-2xl px-5 py-3.5 text-sm bg-white">
                          <option value="">Choose...</option>
                          {[...services, ...academyCourses].map(item => (
                            <option key={item.id} value={typeof item === 'object' && 'title' in item ? item.title : ''}>
                              {typeof item === 'object' && 'title' in item ? item.title : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="text-xs text-gray-500 block mb-2">DATE</label>
                        <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="w-full border border-gray-200 focus:border-[#d4af37] rounded-2xl px-5 py-3.5 text-sm" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-xs text-gray-500 block mb-2">ADDITIONAL NOTES</label>
                      <textarea name="message" value={formData.message} onChange={handleInputChange} rows={3} placeholder="Any specific concerns or time preferences?" className="w-full border border-gray-200 focus:border-[#d4af37] rounded-3xl px-5 py-4 text-sm"></textarea>
                    </div>
                    
                    <button 
                      type="submit"
                      className="w-full py-4 mt-3 bg-gradient-to-r from-[#2c2c2c] to-black text-white font-medium rounded-3xl tracking-widest text-sm active:scale-[0.985] transition-transform"
                    >
                      CONFIRM APPOINTMENT REQUEST
                    </button>
                  </form>
                </>
              ) : (
                <div className="px-10 py-16 text-center">
                  <div className="mx-auto w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-8">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="text-4xl font-light tracking-tight">Thank You!</div>
                  <p className="text-xl mt-3 text-[#555]">Your appointment request has been received.</p>
                  <p className="mt-8 text-sm text-[#777]">Our team will call you shortly to confirm the details.<br />You will also receive a confirmation on WhatsApp.</p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS TOAST */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 60 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#2c2c2c] text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-4 z-[120]"
          >
            <div className="bg-emerald-400 text-black rounded-xl p-1">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7" />
              </svg>
            </div>
            <div>
              <div className="font-medium">Request Received Successfully</div>
              <div className="text-xs text-white/60">Dr. Sharma’s team will contact you soon</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
