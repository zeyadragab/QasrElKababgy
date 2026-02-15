import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
      {/* Image */}
      <img
        src={item.image}
        alt={item.nameEn}
        className="w-24 h-24 object-cover rounded-lg"
      />

      {/* Item Details */}
      <div className="flex-grow">
        <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
        <p className="text-sm text-gray-600">{item.nameEn}</p>
        <p className="text-lg font-semibold text-primary-600 mt-1">
          {item.price} ج.م
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex items-center border border-gray-300 rounded-lg">
        <button
          onClick={handleDecrement}
          className="p-2 hover:bg-gray-100 transition-colors"
        >
          <FiMinus size={16} />
        </button>
        <span className="px-4 font-semibold">{item.quantity}</span>
        <button
          onClick={handleIncrement}
          className="p-2 hover:bg-gray-100 transition-colors"
        >
          <FiPlus size={16} />
        </button>
      </div>

      {/* Subtotal */}
      <div className="text-right min-w-[80px]">
        <p className="text-lg font-bold text-gray-900">
          {item.price * item.quantity} ج.م
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={handleRemove}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
        title="حذف"
      >
        <FiTrash2 size={20} />
      </button>
    </div>
  );
};

export default CartItem;
