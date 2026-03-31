import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Banknote, Check, Clock, Users, TrendingUp, CreditCard, ArrowLeft } from 'lucide-react';

interface Order {
  id: string;
  name: string;
  items: Array<{ emoji: string; name: string; qty: number }>;
  total: number;
  status: 'pending' | 'paid' | 'completed';
  paymentMethod: 'cash' | 'card' | null;
  time: string;
}

export default function CashierPage() {
  const { t } = useLanguage();
  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      name: 'Ali',
      items: [{ emoji: '🍹', name: 'Mojito', qty: 2 }],
      total: 34000,
      status: 'pending',
      paymentMethod: null,
      time: '10:45',
    },
    {
      id: '2',
      name: 'Vali',
      items: [{ emoji: '🥤', name: 'Lemonade', qty: 1 }],
      total: 17000,
      status: 'paid',
      paymentMethod: 'card',
      time: '10:47',
    },
    {
      id: '3',
      name: 'Guli',
      items: [{ emoji: '🧪', name: 'Custom', qty: 3 }],
      total: 51000,
      status: 'pending',
      paymentMethod: null,
      time: '10:50',
    },
  ]);
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [processingPayment, setProcessingPayment] = useState(false);

  const formatSum = (n: number) => n.toLocaleString('en-US') + ' UZS';

  const handlePayment = (orderId: string, method: 'cash' | 'card') => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: 'paid', paymentMethod: method } : o
      )
    );
    setProcessingPayment(false);
    setSelectedOrder(null);
  };

  const markAsCompleted = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: 'completed' } : o
      )
    );
  };

  const pendingOrders = orders.filter((o) => o.status === 'pending');
  const paidOrders = orders.filter((o) => o.status === 'paid');

  const totalRevenue = orders
    .filter((o) => o.status === 'paid' || o.status === 'completed')
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="min-h-screen bg-[#080d1a] relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="gradient-orb orb-1" />
        <div className="gradient-orb orb-2" />
        <div className="gradient-orb orb-3" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 md:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <a href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00e5a0]/20 to-[#00bcd4]/20 flex items-center justify-center">
                <Banknote className="w-6 h-6 text-[#00e5a0]" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-wide uppercase text-[#ffe234]">
                  {t('cashier.title')}
                </h1>
                <p className="text-sm text-white/50">{t('cashier.subtitle')}</p>
              </div>
            </a>
          </div>
          <a
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 hover:border-[#00e5a0]/50 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('nav.home')}
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-[#ff4d8d]" />
              <span className="text-white/50 text-sm">{t('cashier.pending')}</span>
            </div>
            <div className="text-3xl font-black text-[#ff4d8d]">{pendingOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Check className="w-5 h-5 text-[#ffe234]" />
              <span className="text-white/50 text-sm">{t('cashier.paid')}</span>
            </div>
            <div className="text-3xl font-black text-[#ffe234]">{paidOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Users className="w-5 h-5 text-[#00e5a0]" />
              <span className="text-white/50 text-sm">{t('cashier.readyForBar')}</span>
            </div>
            <div className="text-3xl font-black text-[#00e5a0]">{paidOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-5 h-5 text-[#00bcd4]" />
              <span className="text-white/50 text-sm">{t('cashier.revenue')}</span>
            </div>
            <div className="text-xl font-black text-[#00bcd4]">{formatSum(totalRevenue)}</div>
          </div>
        </div>

        {/* Orders Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pending Orders */}
          <div className="glass rounded-2xl p-6 border border-[#ff4d8d]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Clock className="w-5 h-5 text-[#ff4d8d]" />
              <h3 className="font-bold text-[#ff4d8d]">{t('cashier.pendingOrders')}</h3>
              <span className="ml-auto bg-[#ff4d8d] text-white text-xs font-bold px-3 py-1 rounded-full">
                {pendingOrders.length}
              </span>
            </div>
            <div className="space-y-3">
              {pendingOrders.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-8">No pending orders</p>
              ) : (
                pendingOrders.map((order) => (
                  <button
                    key={order.id}
                    onClick={() => {
                      setSelectedOrder(order.id);
                      setProcessingPayment(true);
                    }}
                    className="w-full p-4 rounded-xl glass border border-white/10 hover:border-[#ff4d8d]/50 transition-all text-left hover:scale-[1.02]"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#ff4d8d]/20 flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#ff4d8d]" />
                        </div>
                        <span className="font-bold text-lg">{order.name}</span>
                      </div>
                      <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-full">{order.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-white/50">
                        {order.items.map((i) => `${i.emoji} x${i.qty}`).join('  ')}
                      </span>
                      <span className="font-black text-[#ffe234] text-lg">{formatSum(order.total)}</span>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Paid Orders - Ready for Bar */}
          <div className="glass rounded-2xl p-6 border border-[#00e5a0]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Check className="w-5 h-5 text-[#00e5a0]" />
              <h3 className="font-bold text-[#00e5a0]">{t('cashier.readyForBar')}</h3>
              <span className="ml-auto bg-[#00e5a0] text-[#080d1a] text-xs font-bold px-3 py-1 rounded-full">
                {paidOrders.length}
              </span>
            </div>
            <div className="space-y-3">
              {paidOrders.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-8">No paid orders</p>
              ) : (
                paidOrders.map((order) => (
                  <div
                    key={order.id}
                    className="w-full p-4 rounded-xl glass border border-[#00e5a0]/30"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#00e5a0]/20 flex items-center justify-center">
                          <Users className="w-5 h-5 text-[#00e5a0]" />
                        </div>
                        <span className="font-bold text-lg">{order.name}</span>
                      </div>
                      <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-full">{order.time}</span>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm text-white/50">
                        {order.items.map((i) => `${i.emoji} x${i.qty}`).join('  ')}
                      </span>
                      <span className="font-black text-[#ffe234] text-lg">{formatSum(order.total)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs px-3 py-1.5 rounded-full font-bold ${
                          order.paymentMethod === 'cash'
                            ? 'bg-[#00e5a0]/20 text-[#00e5a0]'
                            : 'bg-[#ff4d8d]/20 text-[#ff4d8d]'
                        }`}
                      >
                        {order.paymentMethod === 'cash' ? '💵 Cash' : '💳 Card'}
                      </span>
                      <button
                        onClick={() => markAsCompleted(order.id)}
                        className="ml-auto text-sm bg-[#00e5a0] text-[#080d1a] px-4 py-2 rounded-full font-bold hover:scale-105 transition-transform"
                      >
                        → {t('cashier.sendToBar')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      {processingPayment && selectedOrder && (
        <div
          className="fixed inset-0 z-[2000] flex items-center justify-center p-4 bg-[#080d1a]/90 backdrop-blur-xl"
          onClick={(e) => e.target === e.currentTarget && setProcessingPayment(false)}
        >
          <div className="relative w-full max-w-md glass-strong rounded-3xl p-6 md:p-8">
            <button
              onClick={() => {
                setProcessingPayment(false);
                setSelectedOrder(null);
              }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#ffe234]/20 to-[#ff9800]/20 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-10 h-10 text-[#ffe234]" />
              </div>
              <h3 className="text-2xl font-black mb-2">{t('cashier.processPayment')}</h3>
              <p className="text-white/50 mb-2">
                {orders.find((o) => o.id === selectedOrder)?.name}
              </p>
              <p className="text-3xl font-black text-[#ffe234]">
                {formatSum(orders.find((o) => o.id === selectedOrder)?.total || 0)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handlePayment(selectedOrder, 'cash')}
                className="p-6 rounded-2xl glass border border-white/10 hover:border-[#00e5a0]/50 transition-all hover:scale-105 group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">💵</div>
                <div className="font-bold">{t('payment.cash')}</div>
              </button>
              <button
                onClick={() => handlePayment(selectedOrder, 'card')}
                className="p-6 rounded-2xl glass border border-white/10 hover:border-[#ff4d8d]/50 transition-all hover:scale-105 group"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">💳</div>
                <div className="font-bold">{t('payment.card')}</div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
