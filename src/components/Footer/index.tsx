import { Mail, Phone, MapPin, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-800 border-t border-white/10 pt-16 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-r from-primary-500 to-secondary-500 w-8 h-8 rounded-lg"></div>
              <span className="ml-2 text-xl font-bold">Nexus<span className="text-primary-400">Flow</span></span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              构建未来的数字化工作流平台，帮助企业通过智能化自动化和实时协作功能提升工作效率。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">产品</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">功能</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">定价</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">集成</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">路线图</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">资源</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">文档</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">博客</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">社区</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors">支持中心</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">联系</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Mail className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <span className="text-gray-400">contact@nexusflow.com</span>
              </li>
              <li className="flex items-start">
                <Phone className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <span className="text-gray-400">+86 400 123 4567</span>
              </li>
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-gray-400 mr-3 mt-0.5" />
                <span className="text-gray-400">北京市朝阳区科技园</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} NexusFlow. 保留所有权利。
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-500 hover:text-gray-400 text-sm transition-colors">隐私政策</a>
              <a href="#" className="text-gray-500 hover:text-gray-400 text-sm transition-colors">服务条款</a>
              <a href="#" className="text-gray-500 hover:text-gray-400 text-sm transition-colors">Cookie 设置</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;