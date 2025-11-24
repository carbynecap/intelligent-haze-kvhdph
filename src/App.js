import React, { useState, useEffect } from 'react';
import { 
  Menu, X, ChevronRight, Lock, Shield, Key, ArrowUpRight, 
  Server, Database, Globe, Sun, Moon, CheckCircle2, Clock, 
  Briefcase, Building2, Users, Send, Linkedin, Mail
} from 'lucide-react';

const CarbyneCapitalFinal = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark'); // 'dark' or 'light'
  const [activeForm, setActiveForm] = useState('investor'); // 'investor' or 'seller'

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    investorType: 'Individual (Accredited)',
    companyName: '',
    shareClass: '',
    volume: '',
  });

  // Handle scroll effects
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle Input Change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle Form Submission (Mailto Trigger)
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const recipient = "admin@carbynecap.com";
    let subject = "";
    let body = "";

    if (activeForm === 'investor') {
      subject = `[New LP Inquiry] ${formData.firstName} ${formData.lastName}`;
      body = `Name: ${formData.firstName} ${formData.lastName}%0D%0AEmail: ${formData.email}%0D%0AInvestor Type: ${formData.investorType}%0D%0A%0D%0ARequest: Please grant access to the Carbyne Capital Data Room.`;
    } else {
      subject = `[Seller Inquiry] ${formData.companyName} - ${formData.volume}`;
      body = `Company: ${formData.companyName}%0D%0AShare Class: ${formData.shareClass}%0D%0AEstimated Volume: ${formData.volume}%0D%0ASeller Email: ${formData.email}%0D%0A%0D%0ARequest: Please provide a valuation/bid for these assets.`;
    }

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  // Theme styles configuration
  const styles = {
    dark: {
      bg: 'bg-slate-950',
      text: 'text-slate-300',
      heading: 'text-white',
      accent: 'text-emerald-400',
      accentBg: 'bg-emerald-500',
      navBg: 'bg-slate-950/90',
      cardBg: 'bg-slate-900/50',
      cardBorder: 'border-slate-800',
      buttonPrimary: 'bg-emerald-500 text-slate-950 hover:bg-emerald-400',
      buttonSecondary: 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700',
      gradientText: 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500',
      heroGradient: 'from-slate-950 via-slate-900/50 to-slate-950',
      tagAllocated: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      tagTarget: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
      logoColor: '#34D399' // Emerald
    },
    light: {
      bg: 'bg-white',
      text: 'text-slate-600',
      heading: 'text-slate-900',
      accent: 'text-blue-900',
      accentBg: 'bg-blue-900',
      navBg: 'bg-white/95',
      cardBg: 'bg-slate-50',
      cardBorder: 'border-slate-200',
      buttonPrimary: 'bg-slate-900 text-white hover:bg-slate-800',
      buttonSecondary: 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50',
      gradientText: 'text-slate-900',
      heroGradient: 'from-white via-slate-50 to-white',
      tagAllocated: 'bg-blue-100 text-blue-800 border-blue-200',
      tagTarget: 'bg-slate-100 text-slate-600 border-slate-200',
      logoColor: '#0F172A' // Slate 900
    }
  };

  const currentStyle = styles[theme];

  const portfolioItems = [
    { name: 'Kraken', category: 'Digital Assets', description: 'Allocated exposure to one of the longest-standing US crypto exchanges.', status: 'Allocated' },
    { name: 'Blockchain.com', category: 'Fintech', description: 'Allocated position in the world\'s most popular wallet and explorer.', status: 'Allocated' },
    { name: 'Consensys', category: 'Infrastructure', description: 'Core Ethereum infrastructure including MetaMask and Infura.', status: 'Allocated' },
    { name: 'OpenAI', category: 'Generative AI', description: 'Targeting secondary blocks in the creators of GPT-4 and Sora.', status: 'Target Pipeline' },
    { name: 'Anthropic', category: 'AI Safety', description: 'Active diligence on Claude 3.5 creators and Constitutional AI.', status: 'Target Pipeline' },
    { name: 'xAI', category: 'Deep Tech', description: 'Targeting exposure to Elon Musk\'s universe-understanding AI.', status: 'Target Pipeline' },
  ];

  // Sophisticated Logo Component (Interlocking C Monogram)
  const Logo = () => (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
      {/* Outer C Shell */}
      <path 
        d="M34 14C32 11 29 10 24 10C16.268 10 10 16.268 10 24C10 31.732 16.268 38 24 38C29 38 32 37 34 34" 
        stroke={currentStyle.logoColor} 
        strokeWidth="2.5" 
        strokeLinecap="round"
      />
      {/* Inner C Link (Interlocking Effect) */}
      <path 
        d="M28 18C27 16.5 25.5 16 24 16C19.5817 16 16 19.5817 16 24C16 28.4183 19.5817 32 24 32C25.5 32 27 31.5 28 30" 
        stroke={theme === 'dark' ? '#22D3EE' : '#94A3B8'} 
        strokeWidth="2.5" 
        strokeLinecap="round"
      />
      {/* Connection Bond */}
      <circle cx="34" cy="24" r="2" fill={currentStyle.logoColor} />
    </svg>
  );

  return (
    <div className={`min-h-screen transition-colors duration-500 ${currentStyle.bg} ${currentStyle.text} font-sans`}>
      
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 border-b ${isScrolled ? `${currentStyle.navBg} shadow-lg ${currentStyle.cardBorder} py-3` : `bg-transparent border-transparent py-6`}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo Area */}
          <div className="flex items-center gap-3">
            <Logo />
            <div className="flex flex-col">
              <span className={`text-xl font-bold tracking-tight leading-none ${currentStyle.heading} ${theme === 'light' ? 'font-serif' : 'font-sans'}`}>CARBYNE</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold opacity-70">Capital</span>
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-full transition-colors ${theme === 'dark' ? 'bg-slate-800 text-yellow-400' : 'bg-slate-100 text-slate-600'}`}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#thesis" className="text-sm font-medium hover:opacity-70 transition-opacity">Strategy</a>
            <a href="#portfolio" className="text-sm font-medium hover:opacity-70 transition-opacity">Portfolio</a>
            <a href="#team" className="text-sm font-medium hover:opacity-70 transition-opacity">Team</a>
            <div className={`h-4 w-px ${theme === 'dark' ? 'bg-slate-800' : 'bg-slate-300'}`}></div>
            <button className={`flex items-center gap-2 text-sm font-semibold hover:opacity-70 transition-opacity ${currentStyle.heading}`}>
              <Lock size={14} />
              LP Portal
            </button>
            <a href="#contact" className={`px-5 py-2 text-sm font-semibold rounded-md transition-all ${currentStyle.buttonPrimary}`}>
              Inquire
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-full ${theme === 'dark' ? 'text-yellow-400' : 'text-slate-600'}`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={currentStyle.heading}>
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-24 lg:pt-52 lg:pb-40 overflow-hidden">
        {/* Background Grid */}
        <div className={`absolute inset-0 bg-[linear-gradient(to_right,${theme==='dark'?'#80808012':'#00000008'}_1px,transparent_1px),linear-gradient(to_bottom,${theme==='dark'?'#80808012':'#00000008'}_1px,transparent_1px)] bg-[size:24px_24px]`}></div>
        <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-b ${currentStyle.heroGradient}`}></div>
        
        <div className="relative max-w-4xl mx-auto px-6 text-center z-10">
          <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border ${currentStyle.cardBorder} ${currentStyle.cardBg} text-xs font-medium tracking-wide uppercase mb-8`}>
            <span className={`w-1.5 h-1.5 rounded-full ${theme === 'dark' ? 'bg-emerald-500' : 'bg-blue-800'}`}></span>
            Direct Secondaries &bull; Fund III
          </div>
          
          <h1 className={`text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-tight ${theme === 'light' ? 'font-serif text-slate-900' : 'text-white'}`}>
            Liquidity for the <br />
            <span className={currentStyle.gradientText}>Future of Technology.</span>
          </h1>
          
          <p className="text-lg md:text-xl opacity-80 mb-12 leading-relaxed max-w-2xl mx-auto">
            Carbyne Capital provides accredited investors with access to late-stage private companies in AI, Robotics, and Blockchain. 
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className={`px-8 py-4 font-bold rounded-md transition-all flex items-center justify-center gap-2 ${currentStyle.buttonPrimary}`}>
              Access Opportunities <ChevronRight size={18} />
            </a>
            <button className={`px-8 py-4 font-medium border rounded-md transition-all flex items-center justify-center gap-2 ${currentStyle.buttonSecondary}`}>
              <Lock size={16} />
              Investor Login
            </button>
          </div>
        </div>
      </section>

      {/* Strategy / Structure Info */}
      <section id="thesis" className={`py-20 border-y ${currentStyle.cardBorder} ${theme === 'light' ? 'bg-slate-50' : 'bg-slate-900/20'}`}>
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
          <div className={`p-8 rounded-lg border ${currentStyle.cardBorder} ${currentStyle.cardBg}`}>
            <Shield className={`w-10 h-10 mb-6 ${theme === 'dark' ? 'text-emerald-400' : 'text-blue-900'}`} />
            <h3 className={`font-bold text-lg mb-3 ${currentStyle.heading}`}>Delaware Structure</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              We utilize a Delaware Master Series LLC structure. This provides segregated liability for each asset, allowing for cleaner single-asset allocations and reduced counterparty risk.
            </p>
          </div>
          <div className={`p-8 rounded-lg border ${currentStyle.cardBorder} ${currentStyle.cardBg}`}>
            <Key className={`w-10 h-10 mb-6 ${theme === 'dark' ? 'text-cyan-400' : 'text-blue-900'}`} />
            <h3 className={`font-bold text-lg mb-3 ${currentStyle.heading}`}>Accredited Access</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              Open to Accredited Investors (Net worth $1M+) and Qualified Purchasers. Minimum ticket size of $100k per allocation allows for diversified portfolio construction.
            </p>
          </div>
          <div className={`p-8 rounded-lg border ${currentStyle.cardBorder} ${currentStyle.cardBg}`}>
            <Database className={`w-10 h-10 mb-6 ${theme === 'dark' ? 'text-purple-400' : 'text-blue-900'}`} />
            <h3 className={`font-bold text-lg mb-3 ${currentStyle.heading}`}>Direct Secondaries</h3>
            <p className="text-sm opacity-70 leading-relaxed">
              We specialize in purchasing equity directly from early employees and founders, as well as LP interests in top-tier venture funds, often at a discount to last round valuation.
            </p>
          </div>
        </div>
      </section>

      {/* Representative Portfolio */}
      <section id="portfolio" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className={`text-3xl font-bold mb-4 ${currentStyle.heading} ${theme === 'light' ? 'font-serif' : ''}`}>Representative Assets</h2>
              <p className="opacity-70 max-w-xl">
                A selection of current holdings and active pipeline targets.
                <br/>Log in to the investor portal to view live Data Rooms and pricing.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioItems.map((item, idx) => (
              <div key={idx} className={`group relative border rounded-lg p-8 transition-all ${currentStyle.cardBg} ${currentStyle.cardBorder} hover:border-opacity-50`}>
                <div className="flex justify-between items-start mb-6">
                  <div className="flex flex-col">
                    <h3 className={`text-2xl font-bold transition-colors ${currentStyle.heading}`}>{item.name}</h3>
                    <span className="text-xs opacity-50 font-mono mt-1 uppercase">{item.category}</span>
                  </div>
                  <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-800 text-slate-400' : 'bg-white text-slate-400 border border-slate-200'}`}>
                    {item.status === 'Allocated' ? <CheckCircle2 size={20} /> : <Clock size={20} />}
                  </div>
                </div>
                <p className="text-sm opacity-70 mb-8 line-clamp-3 leading-relaxed">
                  {item.description}
                </p>
                
                <div className={`flex items-center justify-between pt-6 border-t ${theme === 'dark' ? 'border-slate-800' : 'border-slate-200'}`}>
                  <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded border ${item.status === 'Allocated' ? currentStyle.tagAllocated : currentStyle.tagTarget}`}>
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className={`py-24 border-y ${currentStyle.cardBorder} ${theme === 'light' ? 'bg-slate-50' : 'bg-slate-900/20'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
               <h2 className={`text-3xl font-bold mb-6 ${currentStyle.heading} ${theme === 'light' ? 'font-serif' : ''}`}>Managing Partner</h2>
               <h3 className={`text-xl font-bold mb-2 ${currentStyle.heading}`}>Jason Ben Yair</h3>
               <p className={`text-sm font-semibold uppercase tracking-wider mb-6 opacity-60`}>Founder & Managing Partner</p>
               
               <p className="opacity-70 leading-relaxed mb-6">
                 Jason Ben Yair is the Founder and Managing Partner of Carbyne Capital. He began investing in frontier technology in 2013 while working in real estate private equity, later founding a Bitcoin mining operation which he successfully exited in 2018.
               </p>
               <p className="opacity-70 leading-relaxed mb-8">
                 Since establishing Carbyne in 2017, Jason has focused on providing liquidity solutions for shareholders in the world's most defining private technology companies. He is an active investor in over 50 companies including <strong>OG</strong>, <strong>Nexus</strong>, and <strong>PinAI</strong>. He currently serves as a <strong>Senior Advisor to Bitcoin.com</strong> and a <strong>Venture Partner at the Stanford Blockchain Builders Fund</strong>.
               </p>
               <div className="flex gap-4">
                 <a href="https://www.linkedin.com/in/jason-ben-yair" target="_blank" rel="noopener noreferrer" className={`p-2 rounded-full border ${currentStyle.cardBorder} hover:opacity-70 transition-opacity`}>
                   <Linkedin size={20} />
                 </a>
                 <a href="mailto:admin@carbynecap.com" className={`p-2 rounded-full border ${currentStyle.cardBorder} hover:opacity-70 transition-opacity`}>
                   <Mail size={20} />
                 </a>
               </div>
            </div>
            <div className="order-1 md:order-2 flex justify-center md:justify-end">
              <div className={`relative w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 ${currentStyle.cardBorder} shadow-2xl`}>
                 {/* IMPORTANT: Replace the src below with your local image path.
                    Example: src="/images/jason-headshot.png" or src="image.png" 
                 */}
                 <img 
                   src="/api/placeholder/400/400" 
                   alt="Jason Ben Yair" 
                   className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" 
                 />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Purpose Contact Section */}
      <section id="contact" className={`py-24 ${theme === 'light' ? 'bg-slate-50' : 'bg-slate-900/30'}`}>
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold mb-4 ${currentStyle.heading} ${theme === 'light' ? 'font-serif' : ''}`}>Get in Touch</h2>
            <p className="opacity-70">Please select your inquiry type below.</p>
          </div>

          <div className={`rounded-2xl overflow-hidden shadow-2xl border ${currentStyle.cardBorder} ${currentStyle.cardBg}`}>
            {/* Tabs */}
            <div className="grid grid-cols-2 border-b border-slate-700/50">
              <button 
                onClick={() => setActiveForm('investor')}
                className={`py-6 text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${activeForm === 'investor' ? (theme === 'dark' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-50 text-blue-900') : 'opacity-50 hover:opacity-100'}`}
              >
                <Briefcase size={18} /> I am an Investor
              </button>
              <button 
                onClick={() => setActiveForm('seller')}
                className={`py-6 text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors ${activeForm === 'seller' ? (theme === 'dark' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-50 text-blue-900') : 'opacity-50 hover:opacity-100'}`}
              >
                <Users size={18} /> I am a Seller / Broker
              </button>
            </div>

            <div className="p-8 md:p-12">
              {activeForm === 'investor' ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="p-4 rounded border border-blue-500/20 bg-blue-500/5 flex gap-3 items-start">
                    <Shield className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                    <p className="text-xs opacity-80">
                      <strong>Accredited Investor Requirement:</strong> By submitting this form, you certify that you are an accredited investor with a net worth exceeding $1M (excluding primary residence) or annual income exceeding $200k.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase font-bold mb-2 opacity-60">First Name</label>
                      <input 
                        required name="firstName" value={formData.firstName} onChange={handleInputChange}
                        type="text" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500 ${currentStyle.cardBorder}`} 
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-bold mb-2 opacity-60">Last Name</label>
                      <input 
                        required name="lastName" value={formData.lastName} onChange={handleInputChange}
                        type="text" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500 ${currentStyle.cardBorder}`} 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold mb-2 opacity-60">Email Address</label>
                    <input 
                      required name="email" value={formData.email} onChange={handleInputChange}
                      type="email" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500 ${currentStyle.cardBorder}`} 
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold mb-2 opacity-60">Investor Type</label>
                    <select 
                      name="investorType" value={formData.investorType} onChange={handleInputChange}
                      className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-blue-500 ${currentStyle.cardBorder} ${currentStyle.text}`}
                    >
                      <option className="text-slate-900">Individual (Accredited)</option>
                      <option className="text-slate-900">Family Office</option>
                      <option className="text-slate-900">Fund / Institution</option>
                    </select>
                  </div>
                  <button type="submit" className={`w-full py-4 font-bold rounded transition-all mt-4 flex items-center justify-center gap-2 ${currentStyle.buttonPrimary}`}>
                    Request Data Room Access <Send size={16} />
                  </button>
                </form>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="p-4 rounded border border-emerald-500/20 bg-emerald-500/5 flex gap-3 items-start">
                    <Building2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-xs opacity-80">
                      <strong>Liquidity Solutions:</strong> We provide discreet, fast liquidity for shareholders in late-stage private technology companies.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase font-bold mb-2 opacity-60">Company Name</label>
                      <input 
                        required name="companyName" value={formData.companyName} onChange={handleInputChange}
                        type="text" placeholder="e.g. OpenAI" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 ${currentStyle.cardBorder}`} 
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase font-bold mb-2 opacity-60">Share Class</label>
                      <input 
                        required name="shareClass" value={formData.shareClass} onChange={handleInputChange}
                        type="text" placeholder="e.g. Common / Pref" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 ${currentStyle.cardBorder}`} 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold mb-2 opacity-60">Estimated Volume ($)</label>
                    <input 
                      required name="volume" value={formData.volume} onChange={handleInputChange}
                      type="text" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 ${currentStyle.cardBorder}`} 
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase font-bold mb-2 opacity-60">Your Email</label>
                    <input 
                      required name="email" value={formData.email} onChange={handleInputChange}
                      type="email" className={`w-full p-3 rounded border bg-transparent focus:outline-none focus:ring-1 focus:ring-emerald-500 ${currentStyle.cardBorder}`} 
                    />
                  </div>
                  <button type="submit" className={`w-full py-4 font-bold rounded transition-all mt-4 flex items-center justify-center gap-2 ${currentStyle.buttonPrimary}`}>
                    Submit for Valuation <Send size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 border-t ${currentStyle.cardBorder} ${theme === 'light' ? 'bg-slate-100' : 'bg-slate-950'}`}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="max-w-xs">
            <span className={`text-lg font-bold block mb-4 ${currentStyle.heading}`}>CARBYNE</span>
            <p className="text-xs opacity-60 leading-relaxed">
              Miami Beach &bull; Menlo Park
            </p>
          </div>
          
          <div className="max-w-2xl">
            <p className="text-[10px] opacity-50 leading-relaxed mb-4">
              <strong>DISCLAIMER:</strong> The information provided on this website is for informational purposes only. Carbyne Capital LLC is not a registered broker-dealer or investment advisor. This website does not constitute an offer to sell or a solicitation of an offer to buy any interest in any investment vehicle managed by Carbyne Capital.
            </p>
            <p className="text-[10px] opacity-50 leading-relaxed mb-4">
              Interests in Carbyne Capital's Delaware Master Series LLC are offered solely to Accredited Investors and Qualified Purchasers pursuant to exemptions from registration under the Securities Act of 1933. Any "Target" assets listed are for illustrative purposes of the fund's strategy and may not currently be held. "Allocated" assets represent current holdings within the Master Series.
            </p>
            <p className="text-[10px] opacity-50">
              &copy; 2017-2025 Carbyne Capital. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CarbyneCapitalFinal;