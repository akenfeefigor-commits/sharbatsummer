import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { RefreshCw, ShoppingCart, Sparkles } from 'lucide-react';

interface BuilderProps {
  showToast: (message: string) => void;
}

const bases = [
  { emoji: '💧', translationKey: 'base.soda' },
  { emoji: '🫧', translationKey: 'base.tonic' },
  { emoji: '🍊', translationKey: 'base.orangeJuice' },
  { emoji: '🍎', translationKey: 'base.pomegranateJuice' },
  { emoji: '🍋', translationKey: 'base.lemonJuice' },
];

const flavors = [
  { emoji: '🌿', translationKey: 'flavor.mint' },
  { emoji: '🍓', translationKey: 'flavor.strawberry' },
  { emoji: '🍋', translationKey: 'flavor.lime' },
  { emoji: '🥒', translationKey: 'flavor.cucumber' },
  { emoji: '🍊', translationKey: 'flavor.orange' },
  { emoji: '🫐', translationKey: 'flavor.blueberry' },
  { emoji: '🍍', translationKey: 'flavor.pineapple' },
];

const extras = [
  { emoji: '🍬', translationKey: 'extra.sugarSyrup' },
  { emoji: '🧊', translationKey: 'extra.extraIce' },
  { emoji: '🌶', translationKey: 'extra.spicy' },
  { emoji: '🍯', translationKey: 'extra.honey' },
  { emoji: '🌸', translationKey: 'extra.roseWater' },
];

export default function Builder({ showToast }: BuilderProps) {
  const [selectedBase, setSelectedBase] = useState<string | null>(null);
  const [selectedFlavors, setSelectedFlavors] = useState<string[]>([]);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const { addToCart } = useCart();
  const { t } = useLanguage();

  const toggleBase = (base: string) => {
    setSelectedBase(selectedBase === base ? null : base);
  };

  const toggleFlavor = (flavor: string) => {
    setSelectedFlavors((prev) =>
      prev.includes(flavor)
        ? prev.filter((f) => f !== flavor)
        : [...prev, flavor]
    );
  };

  const toggleExtra = (extra: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extra)
        ? prev.filter((e) => e !== extra)
        : [...prev, extra]
    );
  };

  const getDrinkName = () => {
    const flavorNames = selectedFlavors.slice(0, 2).map((f) => {
      const found = flavors.find((fl) => fl.translationKey === f);
      return found ? t(found.translationKey) : f;
    });
    const baseName = selectedBase
      ? t(bases.find((b) => b.translationKey === selectedBase)?.translationKey || '')
      : '';

    if (flavorNames.length > 0) {
      return `${flavorNames.join(' + ')}${baseName ? ' ' + t('base.on') + ' ' + baseName : ''}`;
    }
    return baseName || t('builder.myDrink');
  };

  const getDrinkEmoji = () => {
    if (selectedFlavors.length > 0) {
      const flavor = flavors.find((f) => f.translationKey === selectedFlavors[0]);
      return flavor ? flavor.emoji : '🥤';
    }
    if (selectedBase) {
      const base = bases.find((b) => b.translationKey === selectedBase);
      return base ? base.emoji : '🥤';
    }
    return '🥤';
  };

  const getSummary = () => {
    const parts = [
      selectedBase ? t(selectedBase) : null,
      ...selectedFlavors.map(f => t(f)),
      ...selectedExtras.map(e => t(e)),
    ].filter(Boolean);
    return parts.join(' · ') || t('builder.selectIngredients');
  };

  const handleAddToCart = () => {
    if (!selectedBase && selectedFlavors.length === 0) {
      showToast('⚠️ ' + t('builder.selectIngredients') + '!');
      return;
    }

    addToCart({
      emoji: getDrinkEmoji(),
      name: getDrinkName(),
      desc: getSummary(),
      type: 'custom',
    });

    showToast(t('toast.added'));
    resetBuilder();
  };

  const resetBuilder = () => {
    setSelectedBase(null);
    setSelectedFlavors([]);
    setSelectedExtras([]);
  };

  const hasSelection = selectedBase || selectedFlavors.length > 0;

  return (
    <section id="builder" className="py-20 md:py-32 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="section-title reveal">
          <span className="section-eyebrow">{t('builder.title')}</span>
          <h2 className="section-heading">
            <span className="text-gradient-lemon">{t('builder.subtitle')}</span>
          </h2>
        </div>

        {/* Builder Box */}
        <div className="reveal glass-strong rounded-3xl p-6 md:p-10 border border-white/10 relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00e5a0]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#ff4d8d]/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            {/* Title */}
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="w-6 h-6 text-[#00e5a0]" />
              <h3 className="text-2xl md:text-3xl font-black tracking-wide">
                {t('builder.constructorTitle')}
              </h3>
            </div>
            <p className="text-white/50 mb-8">
              {t('builder.constructorDesc')}
            </p>

            {/* Step 1: Base */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-black text-[#00e5a0] tracking-widest uppercase">
                  {t('builder.selectBase')}
                </span>
                <span className="text-xs text-white/30">{t('builder.chooseOne')}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {bases.map((base) => (
                  <button
                    key={base.translationKey}
                    onClick={() => toggleBase(base.translationKey)}
                    className={`option-btn-mega ${
                      selectedBase === base.translationKey ? 'selected-mint' : ''
                    }`}
                  >
                    {base.emoji} {t(base.translationKey)}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Flavors */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-black text-[#ff4d8d] tracking-widest uppercase">
                  {t('builder.selectFlavors')}
                </span>
                <span className="text-xs text-white/30">{t('builder.multiple')}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {flavors.map((flavor) => (
                  <button
                    key={flavor.translationKey}
                    onClick={() => toggleFlavor(flavor.translationKey)}
                    className={`option-btn-mega ${
                      selectedFlavors.includes(flavor.translationKey) ? 'selected-berry' : ''
                    }`}
                  >
                    {flavor.emoji} {t(flavor.translationKey)}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Extras */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xs font-black text-[#ffe234] tracking-widest uppercase">
                  {t('builder.selectToppings')}
                </span>
                <span className="text-xs text-white/30">{t('builder.optional')}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {extras.map((extra) => (
                  <button
                    key={extra.translationKey}
                    onClick={() => toggleExtra(extra.translationKey)}
                    className={`option-btn-mega ${
                      selectedExtras.includes(extra.translationKey) ? 'selected-lemon' : ''
                    }`}
                  >
                    {extra.emoji} {t(extra.translationKey)}
                  </button>
                ))}
              </div>
            </div>

            {/* Result */}
            <div
              className={`glass rounded-2xl p-6 mb-6 border-2 border-dashed transition-all duration-300 ${
                hasSelection
                  ? 'border-[#00e5a0]/50 bg-[#00e5a0]/5'
                  : 'border-white/10'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="text-5xl">{getDrinkEmoji()}</span>
                <div className="flex-1">
                  <h4
                    className={`text-xl font-black ${
                      hasSelection ? 'text-[#00e5a0]' : 'text-white/50'
                    }`}
                  >
                    {hasSelection ? getDrinkName() : t('builder.selectIngredients')}
                  </h4>
                  <p className="text-sm text-white/40 mt-1">{getSummary()}</p>
                </div>
                <div className="text-right">
                  {hasSelection ? (
                    <div className="text-3xl font-black text-[#ffe234] text-glow-lemon">
                      {t('menu.price')}
                    </div>
                  ) : (
                    <div className="text-3xl font-black text-white/20">—</div>
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4">
              <button
                onClick={handleAddToCart}
                disabled={!hasSelection}
                className="btn-mega btn-primary-mega disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>{t('builder.addToCart')}</span>
              </button>
              <button
                onClick={resetBuilder}
                className="btn-mega btn-outline-mega"
              >
                <RefreshCw className="w-5 h-5" />
                <span>{t('builder.reset')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
