import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HeroAnimation } from './components/HeroAnimation';
import { 
  Layout, 
  MapPin, 
  Globe, 
  Megaphone, 
  ShoppingBag, 
  Video, 
  Palette, 
  Calendar, 
  CreditCard, 
  Smartphone,
  CheckCircle2,
  Zap,
  Sparkles,
  Code,
  Instagram,
  Phone,
  MessageCircle,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
  Settings,
  LogOut,
  Save,
  Plus,
  Trash2,
  Image as ImageIcon,
  Type,
  DollarSign
} from 'lucide-react';

// Types for dynamic content
interface Service {
  title: string;
  price: string;
  description: string;
  iconName: string;
  color: string;
}

interface Feature {
  title: string;
  desc: string;
  iconName: string;
}

interface PortfolioItem {
  name: string;
  category: string;
  image: string;
}

interface SiteData {
  hero: {
    title: string;
    subtitle: string;
    badge: string;
  };
  contact: {
    phone: string;
    email: string;
    instagram: string;
    whatsappMessage: string;
  };
  services: Service[];
  features: Feature[];
  portfolio: PortfolioItem[];
}

const initialServices: Service[] = [
  { title: "Simple Landing Page", price: "₹300", description: "Perfect for personal brands. Includes subdomain.", iconName: "Layout", color: "from-purple-500 to-indigo-500" },
  { title: "Google Map Listing", price: "₹200", description: "Get your business discovered locally on Google Maps.", iconName: "MapPin", color: "from-blue-500 to-cyan-500" },
  { title: "Professional Website", price: "₹800 + domain", description: "Full-featured business website with custom design.", iconName: "Globe", color: "from-emerald-500 to-teal-500" },
  { title: "Ads Integration", price: "₹200", description: "Setup Google/Meta ads to boost your sales.", iconName: "Megaphone", color: "from-orange-500 to-amber-500" },
  { title: "E-commerce Store", price: "from ₹1000", description: "Sell products online with a powerful store/app.", iconName: "ShoppingBag", color: "from-rose-500 to-pink-500" },
  { title: "Reels Editing", price: "₹100", description: "High-quality video editing for Instagram & YouTube.", iconName: "Video", color: "from-violet-500 to-purple-500" },
  { title: "Poster Design", price: "₹50", description: "Eye-catching digital posters for any occasion.", iconName: "Palette", color: "from-yellow-500 to-orange-500" },
  { title: "Festival Combo", price: "₹250/year", description: "Year-round festival posters for your brand.", iconName: "Calendar", color: "from-sky-500 to-blue-500" },
  { title: "Visiting Cards", price: "₹230", description: "Premium digital and printable visiting card designs.", iconName: "CreditCard", color: "from-slate-700 to-slate-900" },
  { title: "Custom Apps", price: "Custom Quote", description: "Tailor-made software solutions for your unique needs.", iconName: "Smartphone", color: "from-fuchsia-500 to-pink-500" }
];

const initialFeatures: Feature[] = [
  { title: "Affordable Prices", iconName: "CreditCard", desc: "High quality doesn't have to be expensive." },
  { title: "Fast Delivery", iconName: "Zap", desc: "Get your project ready in record time." },
  { title: "Creative Designs", iconName: "Sparkles", desc: "Stand out with unique, modern aesthetics." },
  { title: "Custom Solutions", iconName: "Code", desc: "Built exactly how you imagined it." }
];

const initialPortfolio: PortfolioItem[] = [
  { name: "Modern E-commerce", category: "Websites", image: "https://picsum.photos/seed/shop/600/400" },
  { name: "Brand Identity", category: "Posters", image: "https://picsum.photos/seed/brand/600/400" },
  { name: "Viral Content", category: "Reels", image: "https://picsum.photos/seed/video/600/400" },
  { name: "Business App", category: "Apps", image: "https://picsum.photos/seed/app/600/400" }
];

const defaultSiteData: SiteData = {
  hero: {
    title: "Bhura Bhai Digital Services",
    subtitle: "Affordable Digital Solutions for Every Business. From landing pages to custom apps, we bring your vision to life.",
    badge: "Digital Excellence in India"
  },
  contact: {
    phone: "9408989655",
    email: "gajendrabhura76@gmail.com",
    instagram: "gajendra_bhura45",
    whatsappMessage: "Hi Bhura Bhai, I'm interested in your digital services. Can we discuss?"
  },
  services: initialServices,
  features: initialFeatures,
  portfolio: initialPortfolio
};

// Icon Mapping
const IconMap: any = {
  Layout, MapPin, Globe, Megaphone, ShoppingBag, Video, Palette, Calendar, CreditCard, Smartphone, CheckCircle2, Zap, Sparkles, Code
};

export default function App() {
  const [siteData, setSiteData] = useState<SiteData>(() => {
    const saved = localStorage.getItem('bhura_site_data');
    return saved ? JSON.parse(saved) : defaultSiteData;
  });

  const [isAdmin, setIsAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  useEffect(() => {
    localStorage.setItem('bhura_site_data', JSON.stringify(siteData));
  }, [siteData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.email === 'admin@bhura.com' && loginForm.password === 'qawsed12') {
      setIsAdmin(true);
      setShowLogin(false);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  const whatsappUrl = `https://wa.me/91${siteData.contact.phone}?text=${encodeURIComponent(siteData.contact.whatsappMessage)}`;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen selection:bg-purple-200 selection:text-purple-900">
      {/* Background Elements */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-200/50 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-orange-100/50 rounded-full blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-mint-gradient-start/10 rounded-full blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl">
        <div className="glass-panel rounded-full px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">B</div>
            <span className="font-bold text-lg hidden sm:block">Bhura Bhai</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            {['Services', 'Why Us', 'Portfolio', 'Contact'].map((item) => (
              <button 
                key={item} 
                onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                className="text-sm font-medium text-slate-600 hover:text-purple-600 transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => scrollToSection('contact')}
              className="hidden sm:flex bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl active:scale-95"
            >
              Get Started
            </button>
            {isAdmin && (
              <button 
                onClick={() => setIsAdmin(false)}
                className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                title="Logout Admin"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 mt-4 glass-panel rounded-3xl p-6 md:hidden"
            >
              <div className="flex flex-col gap-4">
                {['Services', 'Why Us', 'Portfolio', 'Contact'].map((item) => (
                  <button 
                    key={item} 
                    onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                    className="text-left text-lg font-semibold text-slate-700 hover:text-purple-600"
                  >
                    {item}
                  </button>
                ))}
                <hr className="border-slate-200" />
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full bg-purple-600 text-white py-4 rounded-2xl font-bold"
                >
                  Get Started Now
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="pt-32 pb-20 px-6">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative clay-card p-8 md:p-20 overflow-hidden bg-linear-to-br from-purple-50 to-white"
          >
            {/* Decorative Shapes */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-purple-400/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-400/10 rounded-full blur-3xl" />
            
            <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-100 text-purple-700 text-sm font-bold"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{siteData.hero.badge}</span>
                </motion.div>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]"
                >
                  {siteData.hero.title.split(' ').slice(0, 2).join(' ')} <br />
                  <span className="gradient-text from-purple-600 via-pink-500 to-orange-500">
                    {siteData.hero.title.split(' ').slice(2).join(' ')}
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-xl text-slate-600 max-w-lg leading-relaxed"
                >
                  {siteData.hero.subtitle}
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4"
                >
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group"
                  >
                    Get Your Website Now
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button 
                    onClick={() => scrollToSection('services')}
                    className="px-8 py-4 bg-white text-slate-900 border-2 border-slate-100 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center"
                  >
                    View Services
                  </button>
                </motion.div>
              </div>

              <div className="relative hidden lg:block h-[400px]">
                <HeroAnimation />
                <div className="relative h-full">
                  {/* Floating UI Elements */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="absolute -top-10 -right-10 glass-panel p-6 rounded-3xl shadow-2xl z-20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Project Status</p>
                        <p className="font-bold text-slate-800">100% Completed</p>
                      </div>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                    className="absolute -bottom-10 -left-10 glass-panel p-6 rounded-3xl shadow-2xl z-20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                        <Zap className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Delivery</p>
                        <p className="font-bold text-slate-800">Super Fast</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Services Section */}
        <section id="services" className="max-w-7xl mx-auto mb-32">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900">Our Premium <span className="text-purple-600">Services</span></h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">We offer a wide range of digital services tailored to help your business grow in the digital landscape.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {siteData.services.map((service, index) => {
              const Icon = IconMap[service.iconName] || Layout;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="clay-card p-8 group cursor-pointer transition-all hover:shadow-2xl"
                >
                  <div className={`w-14 h-14 bg-linear-to-br ${service.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">{service.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 leading-relaxed">{service.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-black text-slate-900">{service.price}</span>
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-us" className="max-w-7xl mx-auto mb-32">
          <div className="clay-card p-12 md:p-20 bg-linear-to-br from-slate-900 to-slate-800 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full blur-[100px]" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-black leading-tight">Why Businesses <br /> <span className="text-purple-400">Trust Us</span></h2>
                <p className="text-slate-400 text-lg">We combine creativity with technical expertise to deliver results that matter. Our commitment to affordability and speed makes us the preferred choice.</p>
                
                <div className="space-y-4">
                  {['100% Satisfaction Guaranteed', '24/7 Priority Support', 'Free Consultation'].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {siteData.features.map((feature, index) => {
                  const Icon = IconMap[feature.iconName] || CreditCard;
                  return (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.05 }}
                      className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 rounded-[32px] space-y-4"
                    >
                      <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-lg">{feature.title}</h4>
                      <p className="text-slate-400 text-xs leading-relaxed">{feature.desc}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="portfolio" className="max-w-7xl mx-auto mb-32">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900">Featured <span className="text-orange-500">Work</span></h2>
              <p className="text-slate-500 max-w-xl text-lg">Take a look at some of our recent projects and creative designs.</p>
            </div>
            <button className="px-8 py-4 glass-panel rounded-2xl font-bold text-slate-700 hover:bg-white transition-all">
              View All Projects
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.portfolio.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative clay-card p-4 h-[400px] overflow-hidden"
              >
                <div className="w-full h-full rounded-[30px] overflow-hidden relative">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <span className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">{item.category}</span>
                    <h4 className="text-white text-xl font-bold">{item.name}</h4>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl md:text-5xl font-black text-slate-900">Let's Build Something <span className="text-purple-600">Amazing</span></h2>
                <p className="text-slate-500 text-lg leading-relaxed">Ready to take your business to the next level? Contact us today for a free consultation and quote.</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="clay-card p-8 flex flex-col items-center text-center gap-4 hover:bg-emerald-50 transition-colors group">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">WhatsApp</h4>
                    <p className="text-slate-500 text-sm">Chat with us instantly</p>
                  </div>
                </a>
                
                <a href={`tel:+91${siteData.contact.phone}`} className="clay-card p-8 flex flex-col items-center text-center gap-4 hover:bg-blue-50 transition-colors group">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Call Us</h4>
                    <p className="text-slate-500 text-sm">+91 {siteData.contact.phone}</p>
                  </div>
                </a>
                
                <a href={`https://instagram.com/${siteData.contact.instagram}`} target="_blank" rel="noopener noreferrer" className="clay-card p-8 flex flex-col items-center text-center gap-4 hover:bg-pink-50 transition-colors group sm:col-span-2">
                  <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform">
                    <Instagram className="w-8 h-8" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Instagram</h4>
                    <p className="text-slate-500 text-sm">Follow @{siteData.contact.instagram}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="clay-card p-8 md:p-12">
              <form className="space-y-6" onSubmit={handleFormSubmit}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-purple-500 focus:bg-white outline-hidden transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                    <input required type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-purple-500 focus:bg-white outline-hidden transition-all" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Service Interested In</label>
                  <select required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-purple-500 focus:bg-white outline-hidden transition-all appearance-none">
                    <option value="">Select a service</option>
                    {siteData.services.map(s => <option key={s.title} value={s.title}>{s.title}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Your Message</label>
                  <textarea required rows={4} placeholder="Tell us about your project..." className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-purple-500 focus:bg-white outline-hidden transition-all resize-none"></textarea>
                </div>

                <button 
                  disabled={formStatus !== 'idle'}
                  className={`w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2 ${
                    formStatus === 'success' ? 'bg-emerald-500 text-white' : 'bg-linear-to-r from-purple-600 to-pink-500 text-white hover:shadow-2xl hover:-translate-y-1'
                  }`}
                >
                  {formStatus === 'idle' && 'Send Message'}
                  {formStatus === 'sending' && 'Sending...'}
                  {formStatus === 'success' && (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Sent to {siteData.contact.email}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 pt-20 pb-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-linear-to-br from-purple-600 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">B</div>
                <span className="font-bold text-xl">Bhura Bhai</span>
              </div>
              <p className="text-slate-500 leading-relaxed">Empowering businesses across India with modern digital solutions at prices that make sense.</p>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-purple-600 transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-purple-600 transition-colors">Services</a></li>
                <li><a href="#portfolio" className="hover:text-purple-600 transition-colors">Portfolio</a></li>
                <li><a href="#contact" className="hover:text-purple-600 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Services</h4>
              <ul className="space-y-4 text-slate-500">
                <li><a href="#" className="hover:text-purple-600 transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">App Development</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Graphic Design</a></li>
                <li><a href="#" className="hover:text-purple-600 transition-colors">Digital Marketing</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6">Newsletter</h4>
              <p className="text-slate-500 mb-6 text-sm">Subscribe to get the latest updates and offers.</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email" className="bg-slate-50 px-4 py-3 rounded-xl w-full text-sm outline-hidden focus:ring-2 focus:ring-purple-500" />
                <button className="bg-slate-900 text-white p-3 rounded-xl hover:bg-slate-800 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between pt-10 border-t border-slate-100 gap-6">
            <p className="text-slate-400 text-sm">© 2024 Bhura Bhai Digital Services of India. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href={`https://instagram.com/${siteData.contact.instagram}`} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-purple-600 transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-purple-600 transition-colors"><MessageCircle className="w-5 h-5" /></a>
              <a href={`tel:+91${siteData.contact.phone}`} className="text-slate-400 hover:text-purple-600 transition-colors"><Phone className="w-5 h-5" /></a>
              <button 
                onClick={() => setShowLogin(true)}
                className="text-slate-400 hover:text-purple-600 transition-colors"
                title="Admin Login"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Admin Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/50 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="clay-card p-8 w-full max-w-md relative"
            >
              <button onClick={() => setShowLogin(false)} className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mx-auto mb-4">
                  <Settings className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold">Admin Login</h3>
                <p className="text-slate-500">Access your dashboard</p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Email</label>
                  <input 
                    type="email" 
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-purple-500 focus:bg-white outline-hidden transition-all" 
                    placeholder="admin@bhura.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Password</label>
                  <input 
                    type="password" 
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-purple-500 focus:bg-white outline-hidden transition-all" 
                    placeholder="••••••••"
                  />
                </div>
                {loginError && <p className="text-red-500 text-sm font-bold text-center">{loginError}</p>}
                <button className="w-full py-4 bg-purple-600 text-white rounded-2xl font-bold shadow-lg hover:bg-purple-700 transition-all">
                  Login
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Panel Overlay */}
      <AnimatePresence>
        {isAdmin && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            className="fixed inset-y-0 right-0 z-[100] w-full max-w-2xl bg-white shadow-2xl overflow-y-auto"
          >
            <div className="p-8 space-y-12">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-black text-slate-900">Admin Dashboard</h2>
                  <p className="text-slate-500">Manage your website content</p>
                </div>
                <button 
                  onClick={() => setIsAdmin(false)}
                  className="p-3 bg-slate-100 rounded-2xl hover:bg-slate-200 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Hero Section Editor */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  Hero Section
                </h3>
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600">Title</label>
                    <input 
                      type="text" 
                      value={siteData.hero.title}
                      onChange={(e) => setSiteData({...siteData, hero: {...siteData.hero, title: e.target.value}})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border focus:border-purple-500 outline-hidden"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600">Subtitle</label>
                    <textarea 
                      value={siteData.hero.subtitle}
                      onChange={(e) => setSiteData({...siteData, hero: {...siteData.hero, subtitle: e.target.value}})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border focus:border-purple-500 outline-hidden h-24"
                    />
                  </div>
                </div>
              </div>

              {/* Contact Info Editor */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Phone className="w-5 h-5 text-blue-500" />
                  Contact Details
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600">Phone</label>
                    <input 
                      type="text" 
                      value={siteData.contact.phone}
                      onChange={(e) => setSiteData({...siteData, contact: {...siteData.contact, phone: e.target.value}})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border focus:border-purple-500 outline-hidden"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600">Email</label>
                    <input 
                      type="email" 
                      value={siteData.contact.email}
                      onChange={(e) => setSiteData({...siteData, contact: {...siteData.contact, email: e.target.value}})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border focus:border-purple-500 outline-hidden"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-600">Instagram ID</label>
                    <input 
                      type="text" 
                      value={siteData.contact.instagram}
                      onChange={(e) => setSiteData({...siteData, contact: {...siteData.contact, instagram: e.target.value}})}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border focus:border-purple-500 outline-hidden"
                    />
                  </div>
                </div>
              </div>

              {/* Services Editor */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <Layout className="w-5 h-5 text-emerald-500" />
                    Services
                  </h3>
                  <button 
                    onClick={() => setSiteData({...siteData, services: [...siteData.services, { title: "New Service", price: "₹0", description: "Desc", iconName: "Layout", color: "from-slate-500 to-slate-600" }]})}
                    className="p-2 bg-emerald-100 text-emerald-600 rounded-xl hover:bg-emerald-200 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  {siteData.services.map((service, idx) => (
                    <div key={idx} className="p-6 bg-slate-50 rounded-2xl border space-y-4 relative">
                      <button 
                        onClick={() => setSiteData({...siteData, services: siteData.services.filter((_, i) => i !== idx)})}
                        className="absolute top-4 right-4 text-red-500 hover:bg-red-50 p-2 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <input 
                          placeholder="Title"
                          value={service.title}
                          onChange={(e) => {
                            const newServices = [...siteData.services];
                            newServices[idx].title = e.target.value;
                            setSiteData({...siteData, services: newServices});
                          }}
                          className="px-4 py-2 rounded-lg border"
                        />
                        <input 
                          placeholder="Price"
                          value={service.price}
                          onChange={(e) => {
                            const newServices = [...siteData.services];
                            newServices[idx].price = e.target.value;
                            setSiteData({...siteData, services: newServices});
                          }}
                          className="px-4 py-2 rounded-lg border"
                        />
                      </div>
                      <textarea 
                        placeholder="Description"
                        value={service.description}
                        onChange={(e) => {
                          const newServices = [...siteData.services];
                          newServices[idx].description = e.target.value;
                          setSiteData({...siteData, services: newServices});
                        }}
                        className="w-full px-4 py-2 rounded-lg border h-20"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Portfolio Editor */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-orange-500" />
                    Portfolio
                  </h3>
                  <button 
                    onClick={() => setSiteData({...siteData, portfolio: [...siteData.portfolio, { name: "New Project", category: "Web", image: "https://picsum.photos/seed/new/600/400" }]})}
                    className="p-2 bg-orange-100 text-orange-600 rounded-xl hover:bg-orange-200 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {siteData.portfolio.map((item, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 rounded-2xl border space-y-2 relative">
                      <button 
                        onClick={() => setSiteData({...siteData, portfolio: siteData.portfolio.filter((_, i) => i !== idx)})}
                        className="absolute top-2 right-2 text-red-500 hover:bg-red-50 p-1 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <input 
                        value={item.name}
                        onChange={(e) => {
                          const newPortfolio = [...siteData.portfolio];
                          newPortfolio[idx].name = e.target.value;
                          setSiteData({...siteData, portfolio: newPortfolio});
                        }}
                        className="w-full px-3 py-1 rounded border text-sm"
                      />
                      <input 
                        value={item.image}
                        onChange={(e) => {
                          const newPortfolio = [...siteData.portfolio];
                          newPortfolio[idx].image = e.target.value;
                          setSiteData({...siteData, portfolio: newPortfolio});
                        }}
                        className="w-full px-3 py-1 rounded border text-xs"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-10 flex gap-4">
                <button 
                  onClick={() => {
                    localStorage.setItem('bhura_site_data', JSON.stringify(siteData));
                    alert('Changes saved successfully!');
                  }}
                  className="flex-1 py-4 bg-emerald-600 text-white rounded-2xl font-bold shadow-lg hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Save All Changes
                </button>
                <button 
                  onClick={() => {
                    if (confirm('Are you sure you want to reset to defaults?')) {
                      setSiteData(defaultSiteData);
                    }
                  }}
                  className="px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  Reset
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-emerald-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-600 transition-colors"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute -top-2 -right-2 flex h-5 w-5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-5 w-5 bg-emerald-500 border-2 border-white"></span>
        </span>
      </motion.a>
    </div>
  );
}
