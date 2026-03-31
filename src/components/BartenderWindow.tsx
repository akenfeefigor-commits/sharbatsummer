import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Check, Clock, AlertCircle, Coffee, Sparkles } from 'lucide-react';

interface BartenderWindowProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BartenderOrder {
  id: string;
  name: string;
  items: Array<{ emoji: string; name: string; qty: number; custom?: boolean }>;
  total: number;
  status: 'new' | 'preparing' | 'ready';
  time: string;
  priority: 'normal' | 'urgent';
}

export default function BartenderWindow({ isOpen, onClose }: BartenderWindowProps) {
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

  if (!isOpen) return null;

  return (
    <div
      className={`fixed inset-0 z-[2000] flex items-center justify-center p-4 transition-all duration-300 ${
        isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-[#080d1a]/95 backdrop-blur-xl" />

      <div
        className={`relative w-full max-w-6xl glass-strong rounded-3xl p-6 md:p-8 transition-all duration-500 ${
          isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-8'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#00bcd4]/20 to-[#00e5a0]/20 flex items-center justify-center">
              <Coffee className="w-7 h-7 text-[#00bcd4]" />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-wide uppercase text-[#00bcd4]">
                {t('bartender.title')}
              </h2>
              <p className="text-sm text-white/50">{t('bartender.subtitle')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Stats Bar */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="glass rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="w-5 h-5 text-[#ff4d8d]" />
              <span className="text-white/50 text-sm">{t('bartender.new')}</span>
            </div>
            <div className="text-3xl font-black text-[#ff4d8d]">{newOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-5 h-5 text-[#ffe234]" />
              <span className="text-white/50 text-sm">{t('bartender.preparing')}</span>
            </div>
            <div className="text-3xl font-black text-[#ffe234]">{preparingOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-4 border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <Check className="w-5 h-5 text-[#00e5a0]" />
              <span className="text-white/50 text-sm">{t('bartender.ready')}</span>
            </div>
            <div className="text-3xl font-black text-[#00e5a0]">{readyOrders.length}</div>
          </div>
          <div className="glass rounded-2xl p-4 border border-white/10">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* New Orders */}
          <div className="glass rounded-2xl p-4 border border-[#ff4d8d]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Clock className="w-5 h-5 text-[#ff4d8d]" />
              <h3 className="font-bold text-[#ff4d8d]">{t('bartender.newOrders')}</h3>
              <span className="ml-auto bg-[#ff4d8d] text-white text-xs font-bold px-2 py-1 rounded-full">
                {newOrders.length}
              </span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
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
                          <AlertCircle className="w-4 h-4 text-[#ff4d8d]" />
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
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateOrderStatus(order.id, 'preparing')}
                        className="flex-1 py-2 rounded-lg bg-[#00bcd4] text-[#080d1a] font-bold text-sm hover:scale-105 transition-transform"
                      >
                        ▶️ {t('bartender.startCooking')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Preparing Orders */}
          <div className="glass rounded-2xl p-4 border border-[#ffe234]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Sparkles className="w-5 h-5 text-[#ffe234]" />
              <h3 className="font-bold text-[#ffe234]">{t('bartender.preparingOrders')}</h3>
              <span className="ml-auto bg-[#ffe234] text-[#080d1a] text-xs font-bold px-2 py-1 rounded-full">
                {preparingOrders.length}
              </span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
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
                    <div className="flex gap-2">
                      <button
                        onClick={() => updateOrderStatus(order.id, 'ready')}
                        className="flex-1 py-2 rounded-lg bg-[#00e5a0] text-[#080d1a] font-bold text-sm hover:scale-105 transition-transform"
                      >
                        ✅ {t('bartender.markReady')}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Ready Orders */}
          <div className="glass rounded-2xl p-4 border border-[#00e5a0]/30">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10">
              <Check className="w-5 h-5 text-[#00e5a0]" />
              <h3 className="font-bold text-[#00e5a0]">{t('bartender.readyOrders')}</h3>
              <span className="ml-auto bg-[#00e5a0] text-[#080d1a] text-xs font-bold px-2 py-1 rounded-full">
                {readyOrders.length}
              </span>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar pr-2">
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
                    <div className="flex gap-2">
                      <button
                        onClick={() => markAsDone(order.id)}
                        className="flex-1 py-2 rounded-lg bg-gradient-to-r from-[#00e5a0] to-[#00bcd4] text-[#080d1a] font-black text-sm hover:scale-105 transition-transform"
                      >
                        🎉 {t('bartender.complete')}
                      </button>
                    </div>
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
