import { motion } from 'framer-motion';
import { FiPlay, FiStar, FiThumbsUp } from 'react-icons/fi';
import { useTranslation } from '../hooks/useTranslation';

const VideoComm = () => {
  const { t, language } = useTranslation();

  const videos = [
    {
      id: 1,
      title: 'جولة في مطبخ قصر الكبابجي',
      titleEn: 'Kitchen Tour',
      thumbnail: 'https://via.placeholder.com/600x400/8B0000/FFFFFF?text=Kitchen+Tour',
      views: '250K',
    },
    {
      id: 2,
      title: 'طريقة تحضير الكباب الحلة',
      titleEn: 'How to Make Kebab Halla',
      thumbnail: 'https://via.placeholder.com/600x400/8B4513/FFFFFF?text=Kebab+Recipe',
      views: '180K',
    },
    {
      id: 3,
      title: 'كواليس إعداد المشويات',
      titleEn: 'Behind the Scenes',
      thumbnail: 'https://via.placeholder.com/600x400/DAA520/FFFFFF?text=Behind+Scenes',
      views: '320K',
    },
    {
      id: 4,
      title: 'افتتاح الفرع الجديد',
      titleEn: 'New Branch Opening',
      thumbnail: 'https://via.placeholder.com/600x400/CD853F/FFFFFF?text=New+Branch',
      views: '95K',
    },
    {
      id: 5,
      title: 'أشهى الأطباق في قصر الكبابجي',
      titleEn: 'Best Dishes',
      thumbnail: 'https://via.placeholder.com/600x400/D2691E/FFFFFF?text=Best+Dishes',
      views: '410K',
    },
    {
      id: 6,
      title: 'تجربة عملاء قصر الكبابجي',
      titleEn: 'Customer Experience',
      thumbnail: 'https://via.placeholder.com/600x400/B8860B/FFFFFF?text=Customer+Reviews',
      views: '150K',
    },
  ];

  const reviews = [
    {
      id: 1,
      name: 'أحمد محمد',
      rating: 5,
      comment: 'أفضل مطعم مشويات في مصر، الجودة ممتازة والخدمة رائعة',
      date: '2024-01-15',
    },
    {
      id: 2,
      name: 'سارة علي',
      rating: 5,
      comment: 'الكباب الحلة تحفة فنية، طعم لا يُنسى',
      date: '2024-01-10',
    },
    {
      id: 3,
      name: 'محمود حسن',
      rating: 5,
      comment: 'خدمة توصيل سريعة والأكل يصل ساخن ولذيذ',
      date: '2024-01-08',
    },
    {
      id: 4,
      name: 'مريم أحمد',
      rating: 5,
      comment: 'المكان المفضل لعائلتي، جودة عالية وأسعار مناسبة',
      date: '2024-01-05',
    },
  ];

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
            {t('community.title')}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-gray-100"
          >
            {t('community.subtitle')}
          </motion.p>
        </div>
      </div>

      {/* Videos Section */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('community.videos')}</h2>
            <p className="text-xl text-gray-600">{t('community.videosSubtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group cursor-pointer"
              >
                {/* Video Thumbnail */}
                <div className="relative overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.titleEn}
                    className="w-full h-56 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white rounded-full p-4">
                      <FiPlay size={32} className="text-primary-600" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white px-2 py-1 rounded text-sm">
                    {video.views} {t('community.views')}
                  </div>
                </div>

                {/* Video Info */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {language === 'ar' ? video.title : video.titleEn}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('community.reviews')}</h2>
            <p className="text-xl text-gray-600">{t('community.reviewsSubtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-50 p-6 rounded-xl shadow-md"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-gray-900">{review.name}</h3>
                  <div className="flex items-center">
                    {[...Array(review.rating)].map((_, i) => (
                      <FiStar key={i} className="text-gold-500 fill-gold-500" size={18} />
                    ))}
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed">"{review.comment}"</p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{new Date(review.date).toLocaleDateString('ar-EG')}</span>
                  <button className="flex items-center space-x-1 space-x-reverse text-primary-600 hover:text-primary-700">
                    <FiThumbsUp size={16} />
                    <span>{t('community.helpful')}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Add Review CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-12 text-center"
          >
            <button className="btn-primary text-lg px-8 py-4">
              {t('community.shareExperience')}
            </button>
          </motion.div>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="py-16 bg-gradient-to-br from-primary-800 to-primary-600 text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold mb-4">{t('community.socialMedia')}</h2>
            <p className="text-xl text-gray-100 mb-8">
              {t('community.socialSubtitle')}
            </p>

            <div className="flex justify-center items-center space-x-6 space-x-reverse mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">500K+</div>
                <div className="text-gray-200">{t('community.facebookFollowers')}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">300K+</div>
                <div className="text-gray-200">{t('community.instagramFollowers')}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">150K+</div>
                <div className="text-gray-200">{t('community.youtubeSubscribers')}</div>
              </div>
            </div>

            <p className="text-lg text-gray-100 mb-6">
              {t('community.hashtag')}
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default VideoComm;
