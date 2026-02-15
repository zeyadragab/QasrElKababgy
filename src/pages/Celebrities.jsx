import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { celebritiesData } from '../data/celebritiesData';
import { useTranslation } from '../hooks/useTranslation';

const Celebrities = () => {
  const { t, language } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-800 to-primary-600 text-white py-20">
        <div className="container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold mb-4"
          >
            {t('celebrities.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-100"
          >
            {t('celebrities.subtitle')}
          </motion.p>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <p className="text-xl text-gray-700 leading-relaxed">
            {t('celebrities.intro')}
          </p>
        </motion.div>

        {/* Celebrities Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {celebritiesData.map((celebrity, index) => (
            <motion.div
              key={celebrity.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-80">
                <img
                  src={celebrity.image}
                  alt={celebrity.nameEn}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                {/* Name Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-2xl font-bold mb-1">{celebrity.name}</h3>
                  <p className="text-sm text-gray-200">{celebrity.nameEn}</p>
                  <p className="text-sm text-gold-300 mt-1">{celebrity.title}</p>
                </div>
              </div>

              {/* Testimonial */}
              <div className="p-6">
                <div className="flex items-center mb-3">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="text-gold-500 fill-gold-500" size={18} />
                  ))}
                </div>

                <p className="text-gray-700 mb-4 italic leading-relaxed">
                  "{celebrity.testimonial}"
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{t('celebrities.visitDate')}: {celebrity.visitDate}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-br from-gold-600 to-gold-500 rounded-2xl p-12 text-center text-white"
        >
          <h2 className="text-3xl font-bold mb-4">{t('celebrities.ctaTitle')}</h2>
          <p className="text-xl mb-8 text-gray-100">
            {t('celebrities.ctaSubtitle')}
          </p>
          <a href="/menu">
            <button className="bg-white text-gold-700 hover:bg-gray-100 font-semibold py-4 px-10 rounded-lg text-lg transition-colors duration-200">
              {t('celebrities.orderNow')}
            </button>
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Celebrities;
