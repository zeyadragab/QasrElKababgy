import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import { menuData } from '../../data/menuData';
import { useCart } from '../../context/CartContext';
import { useTranslation } from '../../hooks/useTranslation';

const FeaturedDishes = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const featuredDishes = menuData.filter((item) => item.popular).slice(0, 6);

  const handleAddToCart = (e, dish) => {
    e.stopPropagation(); // Prevent navigation when clicking add to cart
    addToCart(dish, 1);
  };

  const handleCardClick = (dishId) => {
    navigate(`/product/${dishId}`);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{t('featured.title')}</h2>
          <p className="text-xl text-gray-600">{t('featured.subtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => handleCardClick(dish.id)}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={dish.image}
                  alt={dish.nameEn}
                  className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-gold-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {t('featured.badge')}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2 hover:text-primary-600 transition-colors">
                  {language === 'ar' ? dish.name : dish.nameEn}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-2">
                  {language === 'ar' ? dish.description : dish.descriptionEn}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary-600">
                    {dish.price} <span className="text-lg">{t('common.currency')}</span>
                  </div>
                  <button
                    onClick={(e) => handleAddToCart(e, dish)}
                    className="flex items-center space-x-2 space-x-reverse bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
                  >
                    <FiShoppingCart />
                    <span>{t('featured.addToCart')}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/menu">
            <button className="btn-primary text-lg px-8 py-4">
              {t('featured.viewFullMenu')}
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedDishes;
