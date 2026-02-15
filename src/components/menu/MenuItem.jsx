import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiPlus, FiMinus } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useTranslation } from '../../hooks/useTranslation';

const MenuItem = ({ item }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const { t, language } = useTranslation();

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent navigation when clicking add to cart
    addToCart(item, quantity);
    setQuantity(1); // Reset quantity after adding
  };

  const incrementQuantity = (e) => {
    e.stopPropagation();
    setQuantity((prev) => prev + 1);
  };

  const decrementQuantity = (e) => {
    e.stopPropagation();
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleCardClick = () => {
    navigate(`/product/${item.id}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={handleCardClick}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer"
    >
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img
          src={item.image}
          alt={item.nameEn}
          className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
        />
        {item.popular && (
          <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            {t('menu.mostPopular')}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-1 hover:text-primary-600 transition-colors">
          {language === 'ar' ? item.name : item.nameEn}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {language === 'ar' ? item.description : item.descriptionEn}
        </p>

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-primary-600">
            {item.price} <span className="text-base">{t('common.currency')}</span>
          </div>

          <div className="flex items-center space-x-3 space-x-reverse">
            {/* Quantity Selector */}
            <div className="flex items-center border border-gray-300 rounded-lg">
              <button
                onClick={decrementQuantity}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <FiMinus size={16} />
              </button>
              <span className="px-3 font-semibold">{quantity}</span>
              <button
                onClick={incrementQuantity}
                className="p-2 hover:bg-gray-100 transition-colors"
              >
                <FiPlus size={16} />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="bg-primary-600 hover:bg-primary-700 text-white p-3 rounded-lg transition-colors duration-200"
              title={t('featured.addToCart')}
            >
              <FiShoppingCart size={20} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuItem;
