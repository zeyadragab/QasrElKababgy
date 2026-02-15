import { useCart } from '../../context/CartContext';

const CartSummary = () => {
  const { getSubtotal, getTax, getDeliveryFee, getFinalTotal } = useCart();

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg sticky top-24">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">ملخص الطلب</h2>

      <div className="space-y-4">
        {/* Subtotal */}
        <div className="flex justify-between text-gray-700">
          <span>المجموع الفرعي</span>
          <span className="font-semibold">{getSubtotal().toFixed(2)} ج.م</span>
        </div>

        {/* Tax */}
        <div className="flex justify-between text-gray-700">
          <span>الضريبة (14%)</span>
          <span className="font-semibold">{getTax().toFixed(2)} ج.م</span>
        </div>

        {/* Delivery Fee */}
        <div className="flex justify-between text-gray-700">
          <span>رسوم التوصيل</span>
          <span className="font-semibold">{getDeliveryFee().toFixed(2)} ج.م</span>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between text-xl font-bold text-gray-900">
            <span>الإجمالي</span>
            <span className="text-primary-600">{getFinalTotal().toFixed(2)} ج.م</span>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3">
        <button className="w-full btn-primary text-lg py-4">
          إتمام الطلب
        </button>
        <p className="text-sm text-gray-500 text-center">
          وقت التوصيل المتوقع: 30-45 دقيقة
        </p>
      </div>

      {/* Payment Methods */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-3">طرق الدفع المتاحة</h3>
        <div className="flex items-center gap-3">
          <div className="bg-gray-100 px-3 py-2 rounded text-sm">نقداً</div>
          <div className="bg-gray-100 px-3 py-2 rounded text-sm">بطاقة ائتمان</div>
          <div className="bg-gray-100 px-3 py-2 rounded text-sm">محفظة إلكترونية</div>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;
