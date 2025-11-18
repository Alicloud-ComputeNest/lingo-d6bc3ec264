import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-effect py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 w-8 h-8 rounded-lg"></div>
          <span className="ml-2 text-xl font-bold">Nexus<span className="text-primary-400">Flow</span></span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <div 
            className="relative"
            onMouseEnter={() => setIsProductsOpen(true)}
            onMouseLeave={() => setIsProductsOpen(false)}
          >
            <button className="flex items-center text-gray-300 hover:text-white transition-colors">
              产品
              <ChevronDown className={`ml-1 w-4 h-4 transition-transform ${isProductsOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {isProductsOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 glass-effect rounded-lg py-2">
                <a href="#" className="block px-4 py-2 text-sm hover:bg-white/10">核心功能</a>
                <a href="#" className="block px-4 py-2 text-sm hover:bg-white/10">集成方案</a>
                <a href="#" className="block px-4 py-2 text-sm hover:bg-white/10">API文档</a>
              </div>
            )}
          </div>
          
          <a href="#features" className="text-gray-300 hover:text-white transition-colors">功能</a>
          <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">价格</a>
          <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">客户案例</a>
          <a href="#" className="text-gray-300 hover:text-white transition-colors">资源中心</a>
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="text-gray-300 hover:text-white transition-colors">登录</button>
          <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity">
            免费试用
          </button>
        </div>

        {/* Mobile menu button */}
        <button 
          className="md:hidden text-gray-300"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 py-4 border-t border-white/10">
          <div className="flex flex-col space-y-4">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">功能</a>
            <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">价格</a>
            <a href="#testimonials" className="text-gray-300 hover:text-white transition-colors">客户案例</a>
            <a href="#" className="text-gray-300 hover:text-white transition-colors">资源中心</a>
            <div className="pt-4 flex flex-col space-y-3">
              <button className="text-gray-300 hover:text-white transition-colors text-left">登录</button>
              <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity w-full">
                免费试用
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;