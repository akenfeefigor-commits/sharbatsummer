import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Check, Clock, AlertCircle, Coffee, Sparkles, ArrowLeft } from 'lucide-react';

interface BartenderOrder {
  id: string;
  name: string;
  items: Array<{ emoji: string; name: string; qty: number; custom?: boolean }>;
  total: number;
  status: 'new' | 'preparing' | 'ready';
  time: string;
  priority: 'normal' | 'urgent';
}

export default function BartenderPage() {
  const { t } = useLanguage();
  const [orders, setOrders] = useState<BartenderOrder[]>([
    {
      id: '1',
      name: 'Ali',
      items: [{ emoji: '🍹', name: 'Mojito', qty: 2 }],
      total: 34000,
      status: 'new',
      time: '10:45',
      priority: 'normal',
    },
    {
      id: '2',
      name: 'Vali',
      items: [{ emoji: '🥤', name: 'Lemonade', qty: 1 }],
      total: 17000,
      status: 'preparing',
      time: '10:47',
      priority: 'normal',
    },
    {
      id: '3',
      name: 'Guli',
      items: [{ emoji: '🧪', name: 'Custom Drink', qty: 3, custom: true }],
      total: 51000,
      status: 'new',
      time: '10:50',
      priority: 'urgent',
    },
    {
      id: '4',
      name: 'Dilshod',
      items: [{ emoji: '🍋', name: 'Pomegranate-Mint', qty: 2 }],
      total: 34000,
      status: 'ready',
      time: '10:40',
      priority: 'normal',
    },
  ]);

  const updateOrderStatus = (orderId: string, status: 'new' | 'preparing' | 'ready') => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const markAsDone = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  const newOrders = orders.filter((o) => o.status === 'new');
  const preparingOrders = orders.filter((o) => o.status === 'preparing');
  const readyOrders = orders.filter((o) => o.status === 'ready');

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
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00bcd4]/20 to-[#00e5a0]/20 flex items-center justify-center">
              <Coffee className="w-6 h-6 text-[#00bcd4]" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-wide uppercase text-[#00bcd4]">
                {t('bartender.title')}
              </h1>
              <p className="text-sm text-white/50">{t('bartender.subtitle')}</p>
            </div>
          </div>
          <a
            href="/"
            className="flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 hover:border-[#00e5a0]/50 transition-colors text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('nav.home')}
          </a>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-[#ff4d8d]" />
              <span className="text-white/50 text-sm">{t('bartender.new')}</span>
            </div>
            <div className="text-3xl font-black text-[#ff4d8d]">{newOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-[#ffe234]" />
              <span className="text-white/50 text-sm">{t('bartender.preparing')}</span>
            </div>
            <div className="text-3xl font-black text-[#ffe234]">{preparingOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Check className="w-5 h-5 text-[#00e5a0]" />
              <span className="text-white/50 text-sm">{t('bartender.ready')}</span>
            </div>
            <div className="text-3xl font-black text-[#00e5a0]">{readyOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-5 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <AlertCircle className="w-5 h-5 text-[#9c27b0]" />
              <span className="text-white/50 text-sm">{t('bartender.urgent')}</span>
            </div>
            <div className="text-3xl font-black text-[#9c27b0]">
              {orders.filter((o) => o.priority === 'urgent').length}
            </div>
          </div>
        </div>

        {/* Orders Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* New Orders */}
          <div className="glass rounded-2xl p-5 border border-[#ff4d8d]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Clock className="w-5 h-5 text-[#ff4d8d]" />
              <h3 className="font-bold text-[#ff4d8d]">{t('bartender.newOrders')}</h3>
              <span className="ml-auto bg-[#ff4d8d] text-white text-xs font-bold px-3 py-1 rounded-full">
                {newOrders.length}
              </span>
            </div>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
              {newOrders.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-8">No new orders</p>
              ) : (
                newOrders.map((order) => (
                  <div
                    key={order.id}
                    className={`p-4 rounded-xl border transition-all ${
                      order.priority === 'urgent'
                        ? 'bg-[#ff4d8d]/10 border-[#ff4d8d]/50 animate-pulse'
                        : 'glass border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {order.priority === 'urgent' && (
                          <AlertCircle className="w-4 h-4 text-[#ff4d8d] flex-shrink-0" />
                        )}
                        <span className="font-black text-lg">{order.name}</span>
                      </div>
                      <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-full">
                        {order.time}
                      </span>
                    </div>
                    <div className="space-y-2 mb-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{item.emoji}</span>
                            <div>
                              <span className="font-bold text-sm">{item.name}</span>
                              {item.custom && (
                                <span className="ml-2 text-xs bg-[#00e5a0]/20 text-[#00e5a0] px-2 py-0.5 rounded-full">
                                  ✨ Custom
                                </span>
                              )}
                            </div>
                          </div>
                          <span className="font-black text-[#ffe234]">x{item.qty}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'preparing')}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00bcd4] to-[#00e5a0] text-[#080d1a] font-black text-sm hover:scale-105 transition-transform"
                    >
                      ▶️ {t('bartender.startCooking')}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Preparing Orders */}
          <div className="glass rounded-2xl p-5 border border-[#ffe234]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Sparkles className="w-5 h-5 text-[#ffe234]" />
              <h3 className="font-bold text-[#ffe234]">{t('bartender.preparingOrders')}</h3>
              <span className="ml-auto bg-[#ffe234] text-[#080d1a] text-xs font-bold px-3 py-1 rounded-full">
                {preparingOrders.length}
              </span>
            </div>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
              {preparingOrders.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-8">No orders in progress</p>
              ) : (
                preparingOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl glass border border-[#ffe234]/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-black text-lg">{order.name}</span>
                      <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-full">
                        {order.time}
                      </span>
                    </div>
                    <div className="space-y-2 mb-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{item.emoji}</span>
                            <span className="font-bold text-sm">{item.name}</span>
                          </div>
                          <span className="font-black text-[#ffe234]">x{item.qty}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => updateOrderStatus(order.id, 'ready')}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#ffe234] to-[#ff9800] text-[#080d1a] font-black text-sm hover:scale-105 transition-transform"
                    >
                      ✅ {t('bartender.markReady')}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Ready Orders */}
          <div className="glass rounded-2xl p-5 border border-[#00e5a0]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Check className="w-5 h-5 text-[#00e5a0]" />
              <h3 className="font-bold text-[#00e5a0]">{t('bartender.readyOrders')}</h3>
              <span className="ml-auto bg-[#00e5a0] text-[#080d1a] text-xs font-bold px-3 py-1 rounded-full">
                {readyOrders.length}
              </span>
            </div>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
              {readyOrders.length === 0 ? (
                <p className="text-white/30 text-sm text-center py-8">No ready orders</p>
              ) : (
                readyOrders.map((order) => (
                  <div
                    key={order.id}
                    className="p-4 rounded-xl glass border border-[#00e5a0]/30"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Check className="w-5 h-5 text-[#00e5a0]" />
                        <span className="font-black text-lg">{order.name}</span>
                      </div>
                      <span className="text-xs text-white/50 bg-white/5 px-2 py-1 rounded-full">
                        {order.time}
                      </span>
                    </div>
                    <div className="space-y-2 mb-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-white/70">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">{item.emoji}</span>
                            <span className="text-sm">{item.name}</span>
                          </div>
                          <span className="font-bold">x{item.qty}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => markAsDone(order.id)}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00e5a0] to-[#00bcd4] text-[#080d1a] font-black text-sm hover:scale-105 transition-transform"
                    >
                      🎉 {t('bartender.complete')}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
