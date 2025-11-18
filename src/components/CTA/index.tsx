import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            准备好开启<span className="gradient-text">数字化转型</span>之旅了吗？
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            加入数千家企业的行列，立即体验 NexusFlow 带来的变革
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-8 py-4 rounded-lg font-medium hover:opacity-90 transition-opacity">
              免费试用 14 天
            </button>
            <button className="glass-effect px-8 py-4 rounded-lg font-medium hover:bg-white/20 transition-colors">
              联系销售团队
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;