import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from '../../hooks/useTranslation';

const Hero = () => {
  const { t } = useTranslation();

  return (
    <div className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}></div>
      </div>

      <div className="container-custom py-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              {t('hero.title')}
            </h1>
            <p className="text-2xl md:text-3xl mb-4 text-gold-300">
              Qasr Elkbabgi
            </p>
            <p className="text-xl mb-8 text-gray-200">
              {t('hero.subtitle')}
            </p>
            <p className="text-lg mb-8 text-gray-300">
              {t('hero.description')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu">
                <button className="btn-secondary w-full sm:w-auto text-lg px-8 py-4">
                  {t('hero.orderNow')}
                </button>
              </Link>
              <Link to="/branches">
                <button className="btn-outline bg-white border-white text-primary-900 hover:bg-gray-100 w-full sm:w-auto text-lg px-8 py-4">
                  {t('hero.ourBranches')}
                </button>
              </Link>
            </div>
          </motion.div>

          {/* Right Content - Logo/Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gold-400 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
              <img
                src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_300,w_300,f_auto,q_auto/13987186/961198_854390.png"
                alt="Qasr Elkbabgi"
                className="relative w-64 h-64 md:w-96 md:h-96 object-contain drop-shadow-2xl"
              />
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 pt-12 border-t border-primary-600"
        >
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-400 mb-2">34+</div>
            <div className="text-gray-300">{t('hero.yearsExperience')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-400 mb-2">8</div>
            <div className="text-gray-300">{t('hero.branchesInEgypt')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-400 mb-2">1M+</div>
            <div className="text-gray-300">{t('hero.happyCustomers')}</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-gold-400 mb-2">50+</div>
            <div className="text-gray-300">{t('hero.menuItems')}</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
