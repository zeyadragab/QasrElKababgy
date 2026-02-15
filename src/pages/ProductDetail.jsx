import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiPlus, FiMinus, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { useCart } from '../context/CartContext';
import { menuData } from '../data/menuData';
import { useTranslation } from '../hooks/useTranslation';
import FoodModel3D from '../components/3d/FoodModel3D';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { t, language } = useTranslation();
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [view3D, setView3D] = useState(false);

  // Find the product by ID
  const product = menuData.find((item) => item.id === parseInt(id));

  // If product not found, show error
  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('productDetail.notFound')}</h2>
          <p className="text-gray-600 mb-8">{t('productDetail.notFoundMessage')}</p>
          <Link to="/menu">
            <button className="btn-primary">{t('productDetail.backToMenu')}</button>
          </Link>
        </div>
      </div>
    );
  }

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  // Get related products from the same category
  const relatedProducts = menuData
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white border-b">
        <div className="container-custom py-4">
          <button
            onClick={() => navigate('/menu')}
            className="flex items-center space-x-2 space-x-reverse text-gray-700 hover:text-primary-600 transition-colors"
          >
            <FiArrowLeft size={20} />
            <span>{t('productDetail.backToMenu')}</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="container-custom py-12">
        <div className="grid md:grid-cols-2 gap-12 bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Product Image/3D Toggle */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {view3D ? (
              <div className="w-full h-full min-h-[500px]">
                <FoodModel3D category={product.category} className="h-full" />
              </div>
            ) : (
              <img
                src={product.image}
                alt={product.nameEn}
                className="w-full h-full object-cover"
              />
            )}

            {/* View Toggle Button */}
            <button
              onClick={() => setView3D(!view3D)}
              className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm hover:bg-white text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold shadow-lg transition-colors"
            >
              {view3D ? t('productDetail.viewPhoto') : t('productDetail.view3D')}
            </button>

            {product.popular && (
              <div className="absolute top-6 right-6 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                {t('menu.mostPopular')}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12"
          >
            {/* Category Badge */}
            <div className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm font-semibold mb-4">
              {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
            </div>

            {/* Product Name */}
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              {language === 'ar' ? product.name : product.nameEn}
            </h1>
            {language === 'en' && (
              <p className="text-2xl text-gray-600 mb-6">{product.name}</p>
            )}

            {/* Description */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{t('productDetail.description')}</h3>
              <p className="text-gray-700 leading-relaxed">
                {language === 'ar' ? product.description : product.descriptionEn}
              </p>
            </div>

            {/* Price */}
            <div className="mb-8">
              <p className="text-sm text-gray-600 mb-2">{t('productDetail.price')}</p>
              <p className="text-4xl font-bold text-primary-600">
                {product.price} <span className="text-2xl">{t('common.currency')}</span>
              </p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-8">
              <p className="text-sm text-gray-600 mb-3">{t('productDetail.quantity')}</p>
              <div className="flex items-center border-2 border-gray-300 rounded-lg w-fit">
                <button
                  onClick={decrementQuantity}
                  className="p-4 hover:bg-gray-100 transition-colors"
                >
                  <FiMinus size={20} />
                </button>
                <span className="px-8 text-2xl font-semibold">{quantity}</span>
                <button
                  onClick={incrementQuantity}
                  className="p-4 hover:bg-gray-100 transition-colors"
                >
                  <FiPlus size={20} />
                </button>
              </div>
            </div>

            {/* Subtotal */}
            <div className="mb-8 bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <span className="text-lg text-gray-700">{t('productDetail.subtotal')}:</span>
                <span className="text-2xl font-bold text-gray-900">
                  {product.price * quantity} {t('common.currency')}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center space-x-2 space-x-reverse bg-white border-2 border-primary-600 text-primary-600 hover:bg-primary-50 font-semibold py-4 px-6 rounded-lg transition-colors duration-200"
              >
                {addedToCart ? (
                  <>
                    <FiCheck size={20} />
                    <span>{t('productDetail.addedToCart')}</span>
                  </>
                ) : (
                  <>
                    <FiShoppingCart size={20} />
                    <span>{t('featured.addToCart')}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="flex-1 btn-primary text-lg"
              >
                {t('productDetail.buyNow')}
              </button>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">{t('productDetail.youMayAlsoLike')}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <img
                    src={item.image}
                    alt={item.nameEn}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-900 mb-1">
                      {language === 'ar' ? item.name : item.nameEn}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      {language === 'ar' ? item.nameEn : item.name}
                    </p>
                    <p className="text-xl font-bold text-primary-600">
                      {item.price} {t('common.currency')}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
