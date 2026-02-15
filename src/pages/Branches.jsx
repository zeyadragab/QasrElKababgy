import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiClock, FiExternalLink } from 'react-icons/fi';
import { branchesData, cities } from '../data/branchesData';
import { useTranslation } from '../hooks/useTranslation';

const Branches = () => {
  const { t, language } = useTranslation();
  const [selectedCity, setSelectedCity] = useState('all');

  const filteredBranches =
    selectedCity === 'all'
      ? branchesData
      : branchesData.filter((branch) => branch.city === selectedCity);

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
            {t('branches.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-100"
          >
            {t('branches.subtitle')}
          </motion.p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* City Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <button
                key={city.id}
                onClick={() => setSelectedCity(city.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
                  selectedCity === city.id
                    ? 'bg-primary-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-100 shadow-md'
                }`}
              >
                {language === 'ar' ? city.name : city.nameEn}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Branches Count */}
        <div className="mb-6 text-gray-600 text-center">
          {t('branches.showing')} {filteredBranches.length} {t('branches.of')} {branchesData.length} {t('branches.branch')}
        </div>

        {/* Branches Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredBranches.map((branch, index) => (
            <motion.div
              key={branch.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              {/* Map Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
                <FiMapPin size={60} className="text-white opacity-50" />
              </div>

              {/* Branch Details */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  {language === 'ar' ? branch.name : branch.nameEn}
                </h3>

                <div className="space-y-3">
                  {/* Address */}
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <FiMapPin className="text-primary-600 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-900">
                      {language === 'ar' ? branch.address : branch.addressEn}
                    </p>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center space-x-3 space-x-reverse">
                    <FiPhone className="text-primary-600 flex-shrink-0" size={20} />
                    <a
                      href={`tel:${branch.phone}`}
                      className="text-gray-900 hover:text-primary-600 transition-colors"
                    >
                      {branch.phone}
                    </a>
                  </div>

                  {/* Working Hours */}
                  <div className="flex items-start space-x-3 space-x-reverse">
                    <FiClock className="text-primary-600 mt-1 flex-shrink-0" size={20} />
                    <p className="text-gray-900">
                      {language === 'ar' ? branch.workingHours : branch.workingHoursEn}
                    </p>
                  </div>
                </div>

                {/* View on Map Button */}
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center justify-center space-x-2 space-x-reverse bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                >
                  <FiExternalLink size={18} />
                  <span>{t('branches.viewOnMap')}</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Branches;
