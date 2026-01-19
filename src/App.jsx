import React, { useState, useEffect } from 'react';
import { Search, Droplets, Sparkles, X, ArrowRight, Sun, Moon, Menu } from 'lucide-react';

// --- DATA ---

const TAGS = [
  { id: 'office', label: 'Office/School', category: 'occasion' },
  { id: 'formal', label: 'Formal Events', category: 'occasion' },
  { id: 'party', label: 'Party/Clubbing', category: 'occasion' },
  { id: 'date', label: 'Date Night', category: 'occasion' },
  { id: 'gym', label: 'Gym/Sport', category: 'occasion' },
  { id: 'daily', label: 'Daily Driver', category: 'occasion' },
  { id: 'summer', label: 'Summer/Hot', category: 'season' },
  { id: 'winter', label: 'Winter/Cold', category: 'season' },
  { id: 'teen', label: 'Teen/Youthful', category: 'age' },
  { id: 'mature', label: 'Mature/Classic', category: 'age' },
  { id: 'fresh', label: 'Fresh/Citrus', category: 'scent' },
  { id: 'sweet', label: 'Sweet/Vanilla', category: 'scent' },
  { id: 'spicy', label: 'Spicy/Bold', category: 'scent' },
  { id: 'woody', label: 'Woody/Earth', category: 'scent' },
];

const MEN_PERFUMES = [
  { name: "ACQUA DI GIO", brand: "Giorgio Armani", tags: ['office', 'summer', 'fresh', 'daily', 'gym'], image: "🌊" },
  { name: "VERSACE EROS", brand: "Versace", tags: ['party', 'winter', 'sweet', 'teen', 'date'], image: "🏛️" },
  { name: "DIOR SAUVAGE", brand: "Dior", tags: ['office', 'daily', 'spicy', 'fresh', 'party'], image: "🦅" },
  { name: "BLEU DE CHANEL", brand: "Chanel", tags: ['office', 'formal', 'date', 'fresh', 'woody'], image: "🌑" },
  { name: "CREED AVENTUS", brand: "Creed", tags: ['formal', 'office', 'mature', 'fresh', 'woody'], image: "👑" },
  { name: "1 MILLION", brand: "Paco Rabanne", tags: ['party', 'winter', 'sweet', 'teen'], image: "💰" },
  { name: "INVICTUS AQUA", brand: "Paco Rabanne", tags: ['summer', 'gym', 'fresh', 'teen'], image: "🏆" },
  { name: "POLO RED", brand: "Ralph Lauren", tags: ['sweet', 'winter', 'date', 'teen'], image: "🔴" },
  { name: "POLO BLUE", brand: "Ralph Lauren", tags: ['summer', 'office', 'fresh', 'daily'], image: "🔵" },
  { name: "POLO BLACK", brand: "Ralph Lauren", tags: ['date', 'night', 'spicy', 'woody'], image: "⚫" },
  { name: "POLO SPORT", brand: "Ralph Lauren", tags: ['gym', 'summer', 'fresh', 'teen'], image: "🎾" },
  { name: "BVLGARI AQUA AMARA", brand: "Bvlgari", tags: ['summer', 'beach', 'fresh', 'unique'], image: "🍊" },
  { name: "BVLGARI MAN EXTREME", brand: "Bvlgari", tags: ['office', 'daily', 'fresh', 'woody'], image: "🌵" },
  { name: "D&G LIGHT BLUE", brand: "Dolce & Gabbana", tags: ['summer', 'beach', 'fresh', 'date'], image: "🍋" },
  { name: "CK ONE", brand: "Calvin Klein", tags: ['daily', 'fresh', 'teen', 'summer'], image: "⚪" },
  { name: "CK ETERNITY", brand: "Calvin Klein", tags: ['office', 'mature', 'fresh', 'green'], image: "🌿" },
  { name: "MONT BLANC LEGEND", brand: "Mont Blanc", tags: ['office', 'daily', 'fresh', 'sweet'], image: "✒️" },
  { name: "CLINIQUE HAPPY MEN", brand: "Clinique", tags: ['summer', 'day', 'fresh', 'citrus'], image: "🍊" },
  { name: "LACOSTE WHITE", brand: "Lacoste", tags: ['summer', 'office', 'fresh', 'clean'], image: "🐊" },
  { name: "LACOSTE RED", brand: "Lacoste", tags: ['sport', 'daily', 'fresh', 'fruity'], image: "🍎" },
  { name: "LACOSTE BLACK", brand: "Lacoste", tags: ['summer', 'night', 'woody', 'fresh'], image: "🌘" },
  { name: "DIESEL FUEL FOR LIFE", brand: "Diesel", tags: ['teen', 'daily', 'sweet', 'raspberry'], image: "⛽" },
  { name: "DIESEL ONLY THE BRAVE", brand: "Diesel", tags: ['teen', 'daily', 'leather', 'sweet'], image: "👊" },
  { name: "HUGO BOSS BOTTLED", brand: "Hugo Boss", tags: ['office', 'date', 'sweet', 'apple'], image: "👔" },
  { name: "ISSEY MIYAKE", brand: "Issey Miyake", tags: ['summer', 'formal', 'fresh', 'yuzu'], image: "🌧️" },
  { name: "TOMMY BOY", brand: "Tommy Hilfiger", tags: ['teen', 'school', 'fresh', 'preppy'], image: "🇺🇸" },
  { name: "COOL WATER", brand: "Davidoff", tags: ['gym', 'summer', 'fresh', 'ocean'], image: "🌊" },
  { name: "DRAKKAR NOIR", brand: "Guy Laroche", tags: ['mature', 'classic', 'spicy', 'barbershop'], image: "💂" },
  { name: "FARENHEIT", brand: "Dior", tags: ['winter', 'mature', 'gasoline', 'unique'], image: "🔥" },
  { name: "BACCARAT ROUGE 540", brand: "Maison FK", tags: ['formal', 'date', 'sweet', 'unique', 'luxury'], image: "💎" },
  { name: "VIP BLACK", brand: "Carolina Herrera", tags: ['party', 'date', 'sweet', 'boozy'], image: "🍸" },
  { name: "FERRARI BLACK", brand: "Ferrari", tags: ['daily', 'teen', 'sweet', 'fruity'], image: "🏎️" },
  { name: "SWISS ARMY", brand: "Victorinox", tags: ['school', 'mountain', 'fresh', 'green'], image: "🇨🇭" },
  { name: "DUNHILL DESIRE BLUE", brand: "Dunhill", tags: ['summer', 'fresh', 'ocean', 'sweet'], image: "🟦" },
  { name: "ECLAT MEN", brand: "Lanvin", tags: ['office', 'daily', 'fresh', 'citrus'], image: "🍋" },
  { name: "FIRST INSTINCT", brand: "Abercrombie", tags: ['teen', 'date', 'sweet', 'melon'], image: "🍈" },
  { name: "BLACK MIRROR", brand: "Generic", tags: ['night', 'mystery', 'dark'], image: "🪞" },
  { name: "SCUBA DIVE", brand: "Generic", tags: ['gym', 'sport', 'water'], image: "🤿" },
  { name: "INTENSO", brand: "Dolce & Gabbana", tags: ['winter', 'mature', 'soap', 'herbal'], image: "🧼" },
  { name: "DYLAN BLUE", brand: "Versace", tags: ['office', 'date', 'fresh', 'incense'], image: "🔷" },
  { name: "INVICTUS INTENSE", brand: "Paco Rabanne", tags: ['party', 'winter', 'sweet', 'amber'], image: "🍺" },
  { name: "BANANA REPUBLIC MEN", brand: "Banana Republic", tags: ['office', 'classic', 'clean'], image: "🍌" },
];

const WOMEN_PERFUMES = [
  { name: "ARI", brand: "Ariana Grande", tags: ['sweet', 'teen', 'daily', 'marshmallow'], image: "🍬" },
  { name: "TOMMY GIRL", brand: "Tommy Hilfiger", tags: ['fresh', 'summer', 'teen', 'school'], image: "👧" },
  { name: "GREEN TEA", brand: "Elizabeth Arden", tags: ['fresh', 'summer', 'daily', 'clean'], image: "🍵" },
  { name: "BVLGARI OMNIA AMETHYSTE", brand: "Bvlgari", tags: ['office', 'floral', 'mature', 'clean'], image: "💜" },
  { name: "CAN CAN", brand: "Paris Hilton", tags: ['party', 'sweet', 'teen', 'fruity'], image: "💃" },
  { name: "SECRET CHARM", brand: "Victoria's Secret", tags: ['fresh', 'daily', 'floral'], image: "💐" },
  { name: "BANANA REPUBLIC WOMEN", brand: "Banana Republic", tags: ['office', 'clean', 'formal'], image: "🍌" },
  { name: "CLINIQUE HAPPY WOMEN", brand: "Clinique", tags: ['summer', 'fresh', 'citrus', 'day'], image: "🍊" },
  { name: "ECLAT FOR WOMEN", brand: "Lanvin", tags: ['office', 'date', 'floral', 'fresh'], image: "💜" },
  { name: "VANILLA CHOCOLATE", brand: "Generic", tags: ['sweet', 'winter', 'gourmand'], image: "🍫" },
  { name: "8 NEW YORK", brand: "Generic", tags: ['daily', 'fresh', 'city'], image: "🍎" },
  { name: "CUCUMBER MELON", brand: "Bath & Body Works", tags: ['summer', 'fresh', 'teen', 'fruit'], image: "🍈" },
  { name: "MOONLIGHT", brand: "Ariana Grande", tags: ['date', 'night', 'sweet', 'mystery'], image: "🌙" },
  { name: "MEOW", brand: "Katy Perry", tags: ['sweet', 'teen', 'vanilla', 'cat'], image: "🐱" },
  { name: "MOON SPARKLE", brand: "Escada", tags: ['party', 'summer', 'fruity', 'night'], image: "✨" },
  { name: "BRIGHT CRYSTAL", brand: "Versace", tags: ['date', 'fresh', 'floral', 'classy'], image: "💎" },
  { name: "PURE SEDUCTION", brand: "Victoria's Secret", tags: ['sweet', 'date', 'fruity', 'sexy'], image: "💋" },
  { name: "PEONY & BLUSH", brand: "Jo Malone", tags: ['formal', 'office', 'floral', 'mature'], image: "🌸" },
  { name: "SWEET BABY POWDER", brand: "Generic", tags: ['clean', 'daily', 'baby', 'fresh'], image: "👶" },
  { name: "SEXY LITTLE THINGS", brand: "Victoria's Secret", tags: ['night', 'party', 'sexy'], image: "💄" },
  { name: "PARIS HILTON", brand: "Paris Hilton", tags: ['teen', 'party', 'sweet', 'fruity'], image: "👛" },
  { name: "CLOUD", brand: "Ariana Grande", tags: ['daily', 'sweet', 'teen', 'coconut'], image: "☁️" },
  { name: "AMBER ROMANCE", brand: "Victoria's Secret", tags: ['winter', 'sweet', 'warm', 'date'], image: "🧡" },
  { name: "SEA ISLAND", brand: "Bath & Body Works", tags: ['summer', 'fresh', 'clean', 'beach'], image: "🏖️" },
  { name: "SWEET PEA", brand: "Bath & Body Works", tags: ['teen', 'daily', 'floral', 'sweet'], image: "🫛" },
  { name: "GUCCI RUSH", brand: "Gucci", tags: ['party', 'night', 'unique', 'bold'], image: "📼" },
  { name: "SELENA GOMEZ", brand: "Selena Gomez", tags: ['sweet', 'fruity', 'teen'], image: "🎤" },
  { name: "BOMBSHELL", brand: "Victoria's Secret", tags: ['daily', 'fresh', 'fruity', 'confident'], image: "💣" },
  { name: "ENGLISH PEAR", brand: "Jo Malone", tags: ['office', 'fresh', 'fruity', 'classy'], image: "🍐" },
  { name: "COCONUT PASSION", brand: "Victoria's Secret", tags: ['summer', 'sweet', 'coconut', 'beach'], image: "🥥" },
  { name: "INCANTO SHINE", brand: "Ferragamo", tags: ['summer', 'fruity', 'fresh', 'pineapple'], image: "🍍" },
  { name: "SWEET LIKE CANDY", brand: "Ariana Grande", tags: ['sweet', 'teen', 'sugar', 'pink'], image: "🍭" },
  { name: "ROMANTIC WISH", brand: "Victoria's Secret", tags: ['date', 'floral', 'romantic'], image: "🧞" },
  { name: "INCANTO CHARM", brand: "Ferragamo", tags: ['daily', 'fresh', 'floral', 'teen'], image: "🧿" },
  { name: "FANTASY", brand: "Britney Spears", tags: ['party', 'sweet', 'cupcake', 'teen'], image: "🧁" },
  { name: "LACOSTE PINK", brand: "Lacoste", tags: ['gym', 'teen', 'fresh', 'sport'], image: "🐊" },
  { name: "CHANEL NO.5", brand: "Chanel", tags: ['mature', 'formal', 'classic', 'winter'], image: "👜" },
  { name: "LOVESPELL", brand: "Victoria's Secret", tags: ['teen', 'sweet', 'fruity', 'party'], image: "💜" },
  { name: "ANGEL’S BREATHE", brand: "Generic", tags: ['clean', 'daily', 'soft', 'baby'], image: "👼" },
  { name: "JOVAN WHITE MUSK", brand: "Jovan", tags: ['daily', 'clean', 'musk', 'mature'], image: "🌫️" },
  { name: "DKNY BE DELICIOUS", brand: "DKNY", tags: ['summer', 'fresh', 'apple', 'gym'], image: "🍏" },
  { name: "VANILLA LACE", brand: "Victoria's Secret", tags: ['sweet', 'winter', 'vanilla', 'cozy'], image: "🍦" },
  { name: "BURBERRY WEEKEND", brand: "Burberry", tags: ['daily', 'floral', 'relaxed', 'office'], image: "🧣" },
  { name: "GUCCI BAMBOO", brand: "Gucci", tags: ['office', 'woody', 'floral', 'elegant'], image: "🎋" },
  { name: "VIP ROSE", brand: "Carolina Herrera", tags: ['party', 'date', 'champagne', 'sweet'], image: "🥂" },
  { name: "VIVA LA JUICY", brand: "Juicy Couture", tags: ['teen', 'party', 'sweet', 'caramel'], image: "🎀" },
  { name: "PINK CHIFFON", brand: "Bath & Body Works", tags: ['sweet', 'daily', 'floral', 'soft'], image: "👚" },
  { name: "RALPH & LAUREN BLUE", brand: "Ralph Lauren", tags: ['fresh', 'summer', 'floral', 'clean'], image: "🔵" },
  { name: "CHANEL CHANCE", brand: "Chanel", tags: ['office', 'date', 'floral', 'fresh'], image: "🎲" },
  { name: "COOL WATER WOMEN", brand: "Davidoff", tags: ['gym', 'summer', 'fresh', 'aquatic'], image: "🌊" },
  { name: "ANNA SUI ROMANTICA", brand: "Anna Sui", tags: ['date', 'floral', 'dreamy', 'spring'], image: "🧚" },
  { name: "STRAWBERRY CHAMPAGNE", brand: "Victoria's Secret", tags: ['party', 'sweet', 'fruity', 'bubbly'], image: "🍓" },
  { name: "GIRLFRIEND", brand: "Justin Bieber", tags: ['teen', 'sweet', 'fruity', 'fan'], image: "💿" },
  { name: "SCANDALOUS", brand: "Victoria's Secret", tags: ['party', 'night', 'sexy', 'floral'], image: "😮" },
  { name: "VELVET PETALS", brand: "Victoria's Secret", tags: ['daily', 'floral', 'sweet', 'soft'], image: "🥀" },
  { name: "KILLER QUEEN", brand: "Katy Perry", tags: ['winter', 'party', 'sweet', 'dark'], image: "👑" },
  { name: "JIMMY CHOO", brand: "Jimmy Choo", tags: ['date', 'sweet', 'woody', 'toffee'], image: "👠" },
  { name: "BARE VANILLA", brand: "Victoria's Secret", tags: ['daily', 'sweet', 'vanilla', 'warm'], image: "🍨" },
  { name: "D&G LIGHT BLUE", brand: "Dolce & Gabbana", tags: ['summer', 'fresh', 'lemon', 'beach'], image: "🍋" },
  { name: "DARK ADDICTION", brand: "Generic", tags: ['night', 'mystery', 'spicy', 'bold'], image: "🖤" },
  { name: "SOCIALITE TWIST", brand: "Generic", tags: ['party', 'fruit', 'sweet'], image: "🍸" },
  { name: "VALAYA", brand: "Parfums de Marly", tags: ['formal', 'clean', 'musk', 'luxury'], image: "🕊️" },
];

// --- COMPONENTS ---

const Header = ({ activeGender, setActiveGender, activeTab, setActiveTab, darkMode, setDarkMode }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white/80 dark:bg-zinc-900/90 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 dark:border-zinc-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setActiveTab('home')}>
            <Droplets className="h-6 w-6 text-yellow-500 group-hover:rotate-12 transition-transform" />
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white truncate max-w-[200px] sm:max-w-none">
              Fragranza Olio™<span className="hidden sm:inline"> - Scent<span className="text-yellow-500">Match</span></span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            <button 
              onClick={() => setActiveTab('catalog')}
              className={`text-sm font-bold uppercase tracking-wider transition-colors ${activeTab === 'catalog' ? 'text-yellow-500' : 'text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white'}`}
            >
              Catalog
            </button>
            <button 
              onClick={() => setActiveTab('finder')}
              className={`px-6 py-2 rounded-none text-sm font-bold uppercase tracking-widest transition-all transform hover:-translate-y-0.5 border-2 ${activeTab === 'finder' ? 'bg-yellow-400 border-yellow-400 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]' : 'bg-transparent border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-white hover:border-yellow-400 hover:text-yellow-500'}`}
            >
              Find My Scent
            </button>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
             {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 dark:text-gray-300"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 text-gray-600 dark:text-yellow-400 transition-colors"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            {/* Gender Toggle */}
            <div className="flex bg-gray-100 dark:bg-zinc-800 rounded-lg p-1 border border-gray-200 dark:border-zinc-700">
              <button
                onClick={() => setActiveGender('men')}
                className={`px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold uppercase rounded-md transition-all ${activeGender === 'men' ? 'bg-white dark:bg-zinc-700 text-black dark:text-white shadow-sm' : 'text-gray-400 dark:text-gray-500'}`}
              >
                Men
              </button>
              <button
                onClick={() => setActiveGender('women')}
                className={`px-2 sm:px-3 py-1 text-[10px] sm:text-xs font-bold uppercase rounded-md transition-all ${activeGender === 'women' ? 'bg-white dark:bg-zinc-700 text-black dark:text-white shadow-sm' : 'text-gray-400 dark:text-gray-500'}`}
              >
                Women
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-zinc-900 border-b border-gray-100 dark:border-zinc-800">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button 
              onClick={() => { setActiveTab('catalog'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${activeTab === 'catalog' ? 'bg-yellow-50 dark:bg-zinc-800 text-yellow-600' : 'text-gray-600 dark:text-gray-300'}`}
            >
              Catalog
            </button>
            <button 
              onClick={() => { setActiveTab('finder'); setIsMobileMenuOpen(false); }}
              className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${activeTab === 'finder' ? 'bg-yellow-50 dark:bg-zinc-800 text-yellow-600' : 'text-gray-600 dark:text-gray-300'}`}
            >
              Find My Scent
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Hero = ({ startFinder }) => (
  <div className="relative bg-white dark:bg-zinc-950 overflow-hidden transition-colors duration-300">
    <div className="max-w-7xl mx-auto">
      <div className="relative z-10 pb-8 bg-white dark:bg-zinc-950 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 transition-colors duration-300">
        <svg
          className="hidden lg:block absolute right-0 inset-y-0 h-full w-48 text-white dark:text-zinc-950 transform translate-x-1/2 transition-colors duration-300"
          fill="currentColor"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <polygon points="50,0 100,0 50,100 0,100" />
        </svg>

        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
          <div className="sm:text-center lg:text-left">
            <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
              <span className="block xl:inline">Discover your</span>{' '}
              <span className="block text-yellow-500 xl:inline">signature scent</span>
            </h1>
            <p className="mt-3 text-base text-gray-500 dark:text-gray-400 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              Stop guessing. Use our interactive fragrance builder to find the perfume that perfectly matches your lifestyle, occasion, and personality.
            </p>
            <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
              <div className="rounded-md shadow">
                <button
                  onClick={startFinder}
                  className="w-full flex items-center justify-center px-8 py-3 border-2 border-transparent text-base font-bold uppercase tracking-wider rounded-none text-black bg-yellow-400 hover:bg-yellow-300 md:py-4 md:text-lg md:px-10 transition-all transform hover:-translate-y-1 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] dark:shadow-[4px_4px_0px_0px_rgba(255,255,255,1)]"
                >
                  Start Matching
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
    <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-yellow-50 dark:bg-zinc-900 transition-colors duration-300">
      <div className="h-56 w-full object-cover sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center bg-gradient-to-br from-yellow-400 to-yellow-600 dark:from-zinc-800 dark:to-zinc-900">
         <div className="text-9xl animate-pulse grayscale opacity-50">✨</div>
      </div>
    </div>
  </div>
);

const PerfumeCard = ({ perfume }) => (
  <div className="group relative bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-none p-6 hover:border-yellow-400 dark:hover:border-yellow-400 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(250,204,21,0.2)]">
    <div className="absolute top-4 right-4 text-xs font-bold text-gray-300 dark:text-zinc-600 group-hover:text-yellow-500 transition-colors">
        {perfume.brand.toUpperCase()}
    </div>
    <div className="h-32 w-full flex items-center justify-center text-6xl mb-4 bg-gray-50 dark:bg-zinc-800 rounded-full w-32 mx-auto group-hover:bg-yellow-50 dark:group-hover:bg-zinc-700 transition-colors">
      {perfume.image}
    </div>
    <div className="text-center">
      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{perfume.name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{perfume.brand}</p>
      <div className="flex flex-wrap justify-center gap-1">
        {perfume.tags.slice(0, 3).map(tag => (
          <span key={tag} className="px-2 py-0.5 bg-gray-100 dark:bg-zinc-800 text-gray-600 dark:text-zinc-300 text-xs font-bold uppercase tracking-wider">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Catalog = ({ perfumes }) => {
  const [search, setSearch] = useState('');

  const filtered = perfumes.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.brand.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-white dark:bg-zinc-950 transition-colors duration-300 min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white uppercase tracking-tight">Fragrance Collection</h2>
        <div className="relative w-full md:w-64">
          <input
            type="text"
            placeholder="Search perfumes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border-2 border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-gray-900 dark:text-white rounded-none focus:border-yellow-400 outline-none transition-colors"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((p, idx) => (
          <PerfumeCard key={idx} perfume={p} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-400 dark:text-zinc-600">
          No perfumes found matching your search.
        </div>
      )}
    </div>
  );
};

const DragItem = ({ tag, onDragStart, onClick, isSelected }) => (
  <div
    draggable={!isSelected}
    onDragStart={(e) => onDragStart(e, tag)}
    onClick={() => onClick(tag)}
    className={`
      cursor-grab active:cursor-grabbing select-none
      px-4 py-2 font-bold text-sm transition-all duration-200 uppercase tracking-wide
      flex items-center gap-2 border-2
      ${isSelected 
        ? 'bg-yellow-400 border-yellow-400 text-black shadow-sm' 
        : 'bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-700 text-gray-700 dark:text-gray-300 hover:border-yellow-400 hover:text-yellow-600 dark:hover:text-yellow-400'}
    `}
  >
    {tag.label}
    {isSelected && <X className="h-3 w-3" />}
  </div>
);

const Matcher = ({ perfumes, gender }) => {
  const [selectedTags, setSelectedTags] = useState([]);
  const [match, setMatch] = useState(null);
  const [allMatches, setAllMatches] = useState([]);

  // Calculate matches whenever selected tags change
  useEffect(() => {
    if (selectedTags.length === 0) {
      setMatch(null);
      setAllMatches([]);
      return;
    }

    const scored = perfumes.map(perfume => {
      let score = 0;
      selectedTags.forEach(tag => {
        if (perfume.tags.includes(tag.id)) score += 1;
        // Bonus for "scent" category matches as they are stronger indicators
        if (tag.category === 'scent' && perfume.tags.includes(tag.id)) score += 0.5;
      });
      return { ...perfume, score };
    });

    const sorted = scored.filter(p => p.score > 0).sort((a, b) => b.score - a.score);
    setAllMatches(sorted);
    setMatch(sorted.length > 0 ? sorted[0] : null);
  }, [selectedTags, perfumes]);

  const handleDragStart = (e, tag) => {
    e.dataTransfer.setData("tagId", tag.id);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const tagId = e.dataTransfer.getData("tagId");
    const tag = TAGS.find(t => t.id === tagId);
    if (tag && !selectedTags.find(t => t.id === tag.id)) {
      addToSelection(tag);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const addToSelection = (tag) => {
    if (!selectedTags.find(t => t.id === tag.id)) {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const removeFromSelection = (tagId) => {
    setSelectedTags(selectedTags.filter(t => t.id !== tagId));
  };

  const availableTags = TAGS.filter(t => !selectedTags.find(st => st.id === t.id));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 bg-white dark:bg-zinc-950 min-h-screen transition-colors duration-300">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white uppercase">Build Your Fragrance Profile</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Drag phrases from the box below into the "My Vibe" area, or just click them.</p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Criteria Pool */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-gray-50 dark:bg-zinc-900 p-6 border border-gray-200 dark:border-zinc-800">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Available Traits</h3>
            <div className="flex flex-wrap gap-3">
              {availableTags.map(tag => (
                <DragItem 
                  key={tag.id} 
                  tag={tag} 
                  onDragStart={handleDragStart} 
                  onClick={addToSelection}
                  isSelected={false} 
                />
              ))}
            </div>
            {availableTags.length === 0 && (
                <div className="text-center py-8 text-gray-400 italic">All traits added!</div>
            )}
          </div>
        </div>

        {/* MIDDLE COLUMN: Drop Zone & Calculation */}
        <div className="lg:col-span-2 flex flex-col items-center justify-center space-y-4 py-8 lg:py-0">
            <ArrowRight className="hidden lg:block text-gray-300 dark:text-zinc-700 h-8 w-8" />
            <div className="lg:hidden text-gray-300 font-bold transform rotate-90 text-2xl">↓</div>
        </div>

        {/* RIGHT COLUMN: The Builder */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Drop Zone */}
          <div 
            onDrop={handleDrop} 
            onDragOver={handleDragOver}
            className={`
              relative min-h-[200px] p-6 border-2 border-dashed transition-all duration-300
              ${selectedTags.length > 0 ? 'bg-white dark:bg-zinc-900 border-yellow-400 shadow-lg' : 'bg-gray-50 dark:bg-zinc-900 border-gray-300 dark:border-zinc-700'}
            `}
          >
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">My Vibe</h3>
            
            {selectedTags.length === 0 && (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 dark:text-zinc-600 pointer-events-none">
                <Sparkles className="h-8 w-8 mb-2 opacity-50" />
                <p className="text-sm font-bold uppercase">Drag or click traits here</p>
              </div>
            )}

            <div className="flex flex-wrap gap-2 relative z-10">
              {selectedTags.map(tag => (
                <DragItem 
                  key={tag.id} 
                  tag={tag} 
                  onDragStart={() => {}} 
                  onClick={() => removeFromSelection(tag.id)}
                  isSelected={true} 
                />
              ))}
            </div>
          </div>

          {/* Result Area */}
          {selectedTags.length > 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center justify-center mb-4">
                 <div className="bg-black dark:bg-white text-white dark:text-black w-8 h-8 flex items-center justify-center font-bold">=</div>
               </div>

               {match ? (
                 <div className="bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden border-2 border-yellow-400">
                   <div className="bg-yellow-400 p-4 text-black text-center">
                     <p className="text-xs font-bold tracking-widest uppercase opacity-75">Your Perfect Match</p>
                     <h2 className="text-3xl font-extrabold mt-1 uppercase">{match.name}</h2>
                     <p className="text-sm font-bold opacity-90">{match.brand}</p>
                   </div>
                   <div className="p-8 text-center">
                     <div className="text-8xl mb-6 transform hover:scale-110 transition-transform cursor-pointer">
                        {match.image}
                     </div>
                     <div className="flex justify-center gap-2 mb-6">
                       <span className="inline-flex items-center px-3 py-1 text-xs font-bold uppercase bg-black text-white dark:bg-white dark:text-black">
                         {Math.round((match.score / selectedTags.length) * 100)}% Match
                       </span>
                     </div>
                     <p className="text-gray-600 dark:text-gray-300 text-sm">
                       This fragrance fits your selection of 
                       <span className="font-bold text-black dark:text-white"> {selectedTags.map(t => t.label).join(', ')}</span>.
                     </p>
                   </div>
                   
                   {/* Secondary Matches */}
                   {allMatches.length > 1 && (
                     <div className="bg-gray-50 dark:bg-zinc-800 p-4 border-t border-gray-100 dark:border-zinc-700">
                       <p className="text-xs font-bold text-gray-500 uppercase mb-3 text-center">Other Options</p>
                       <div className="space-y-2">
                         {allMatches.slice(1, 4).map((m, idx) => (
                           <div key={idx} className="flex items-center justify-between bg-white dark:bg-zinc-900 p-2 border border-gray-100 dark:border-zinc-700 hover:border-yellow-400 dark:hover:border-yellow-400 transition-colors cursor-pointer">
                             <div className="flex items-center gap-3">
                               <span className="text-xl">{m.image}</span>
                               <span className="text-sm font-bold text-gray-900 dark:text-white">{m.name}</span>
                             </div>
                             <span className="text-xs font-bold text-gray-400">{Math.round((m.score / selectedTags.length) * 100)}%</span>
                           </div>
                         ))}
                       </div>
                     </div>
                   )}
                 </div>
               ) : (
                 <div className="text-center p-8 bg-white dark:bg-zinc-900 border-2 border-gray-200 dark:border-zinc-700">
                   <p className="text-gray-500 dark:text-gray-400">No exact match found. Try removing some conflicting traits!</p>
                 </div>
               )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="bg-white dark:bg-zinc-950 border-t border-gray-100 dark:border-zinc-800 mt-20 transition-colors duration-300">
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
        
        {/* Socials */}
        <div className="flex justify-center md:justify-start space-x-6 md:order-2">
          <a href="https://www.facebook.com/fragranzaolioperfumesofficial" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-500">
            <span className="sr-only">Facebook</span>
            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
          </a>
          <a href="https://www.tiktok.com/@fragranzaolio" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-yellow-500">
            <span className="sr-only">TikTok</span>
             <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
               <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
             </svg>
          </a>
        </div>

        {/* Address & Info */}
        <div className="md:order-1 text-center md:text-left space-y-2">
          <p className="text-base text-gray-900 dark:text-white font-bold uppercase tracking-wide">
            &copy; 2026 Fragranza Olio
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Blk 16 Lot 1-A, San Dionisio, Dasmarinas City, Cavite
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <a href="tel:0468941679" className="hover:text-yellow-500">0468941679</a>
            <span className="mx-2">|</span> 
            <a href="tel:+639238713111" className="hover:text-yellow-500">+639 238 713 111</a>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <a href="mailto:pcmcosmetictrading@gmail.com" className="hover:text-yellow-500">pcmcosmetictrading@gmail.com</a>
          </p>
        </div>
      </div>
    </div>
  </footer>
);

const App = () => {
  const [activeGender, setActiveGender] = useState('men');
  const [activeTab, setActiveTab] = useState('home');
  const [darkMode, setDarkMode] = useState(false);

  const currentPerfumes = activeGender === 'men' ? MEN_PERFUMES : WOMEN_PERFUMES;

  return (
    <div className={`${darkMode ? 'dark' : ''} min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-gray-100 font-sans selection:bg-yellow-200 transition-colors duration-300`}>
      <Header 
        activeGender={activeGender} 
        setActiveGender={setActiveGender}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />
      
      <div className="animate-in fade-in duration-700">
        {activeTab === 'home' && (
          <Hero startFinder={() => setActiveTab('finder')} />
        )}

        {activeTab === 'catalog' && (
          <Catalog perfumes={currentPerfumes} />
        )}

        {activeTab === 'finder' && (
          <Matcher perfumes={currentPerfumes} gender={activeGender} />
        )}
      </div>

      <Footer />
    </div>
  );
};

export default App;