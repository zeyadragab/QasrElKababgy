import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPhone, FiMapPin, FiClock } from 'react-icons/fi';
import { useTranslation } from '../../hooks/useTranslation';

const CallToAction = () => {
  const { t } = useTranslation();

  return (
    <section className="py-16 bg-gradient-to-br from-gold-600 via-gold-500 to-gold-600 text-white">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-6">{t('cta.title')}</h2>
            <p className="text-xl mb-8 text-gray-100">
              {t('cta.description')}
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-white/20 p-3 rounded-lg">
                  <FiPhone size={24} />
                </div>
                <div>
                  <div className="font-bold text-lg">{t('cta.customerService')}</div>
                  <div className="text-gray-100">19777</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-white/20 p-3 rounded-lg">
                  <FiMapPin size={24} />
                </div>
                <div>
                  <div className="font-bold text-lg">8 {t('cta.branches')}</div>
                  <div className="text-gray-100">{t('cta.allOverEgypt')}</div>
                </div>
              </div>

              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="bg-white/20 p-3 rounded-lg">
                  <FiClock size={24} />
                </div>
                <div>
                  <div className="font-bold text-lg">{t('cta.openDaily')}</div>
                  <div className="text-gray-100">{t('cta.workingHours')}</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu">
                <button className="bg-white text-gold-700 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-colors duration-200 w-full sm:w-auto">
                  {t('cta.orderNow')}
                </button>
              </Link>
              <Link to="/branches">
                <button className="border-2 border-white text-white hover:bg-white hover:text-gold-700 font-semibold py-3 px-8 rounded-lg transition-all duration-200 w-full sm:w-auto">
                  {t('cta.findNearestBranch')}
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-6"
          >
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-sm">{t('cta.freshMeat')}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-sm">{t('cta.deliveryService')}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">5★</div>
              <div className="text-sm">{t('cta.customerRating')}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
              <div className="text-4xl font-bold mb-2">30</div>
              <div className="text-sm">{t('cta.deliveryTime')} ({t('cta.minutes')})</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
