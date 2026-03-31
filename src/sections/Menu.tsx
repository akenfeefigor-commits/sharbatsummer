import { useRef } from 'react';
import { gsap } from 'gsap';
import { useCart } from '../context/CartContext';
import { useLanguage } from '../context/LanguageContext';
import { Plus } from 'lucide-react';

interface MenuProps {
  showToast: (message: string) => void;
}

const drinks = [
  { id: 1, emoji: '🍃', color: 'mint', translationKey: 'drink.mojito' },
  { id: 2, emoji: '🍋', color: 'lemon', translationKey: 'drink.lemonade' },
  { id: 3, emoji: '🥒', color: 'cuke', translationKey: 'drink.cucumberTonic' },
  { id: 4, emoji: '🍓', color: 'berry', translationKey: 'drink.strawberryMojito' },
  { id: 5, emoji: '🍎', color: 'pomeg', translationKey: 'drink.pomegranateMint' },
];

const colorMap: Record<string, { border: string; title: string; tagBorder: string; tagText: string }> = {
  mint: { border: 'border-[#00e5a0]/30', title: 'text-[#00e5a0]', tagBorder: 'border-[#00e5a0]/30', tagText: 'text-[#00e5a0]' },
  lemon: { border: 'border-[#ffe234]/30', title: 'text-[#ffe234]', tagBorder: 'border-[#ffe234]/30', tagText: 'text-[#ffe234]' },
  cuke: { border: 'border-[#7fff6e]/30', title: 'text-[#7fff6e]', tagBorder: 'border-[#7fff6e]/30', tagText: 'text-[#7fff6e]' },
  berry: { border: 'border-[#ff4d8d]/30', title: 'text-[#ff4d8d]', tagBorder: 'border-[#ff4d8d]/30', tagText: 'text-[#ff4d8d]' },
  pomeg: { border: 'border-[#c0392b]/30', title: 'text-[#e57373]', tagBorder: 'border-[#c0392b]/30', tagText: 'text-[#e57373]' },
};

// Tags for each drink
const getDrinkTags = (t: (key: string) => string, drinkId: number): string[] => {
  switch (drinkId) {
    case 1: // Mojito
      return [
        `🌿 ${t('ingredient.mint')}`,
        `🍋 ${t('ingredient.lime')}`,
        `🍬 ${t('ingredient.syrup')}`,
        `💧 ${t('ingredient.soda')}`,
        `🧊 ${t('ingredient.ice')}`,
      ];
    case 2: // Lemonade
      return [
        `🍋 ${t('ingredient.lemon')}`,
        `🍊 ${t('ingredient.orange')}`,
        `🫧 ${t('ingredient.sparkling')}`,
        `🧊 ${t('ingredient.ice')}`,
      ];
    case 3: // Cucumber Tonic
      return [
        `🥒 ${t('ingredient.cucumber')}`,
        `🌿 ${t('ingredient.mint')}`,
        `🫧 ${t('ingredient.tonic')}`,
        `🍋 ${t('ingredient.lime')}`,
        `🧊 ${t('ingredient.ice')}`,
      ];
    case 4: // Strawberry Mojito
      return [
        `🍓 ${t('ingredient.strawberry')}`,
        `🌿 ${t('ingredient.mint')}`,
        `🍋 ${t('ingredient.lime')}`,
        `🍬 ${t('ingredient.syrup')}`,
        `💧 ${t('ingredient.soda')}`,
        `🧊 ${t('ingredient.ice')}`,
      ];
    case 5: // Pomegranate Mint
      return [
        `🍎 ${t('ingredient.pomegranate')}`,
        `🌿 ${t('ingredient.mint')}`,
        `🍬 ${t('ingredient.syrup')}`,
        `🫧 ${t('ingredient.sparkling')}`,
        `🧊 ${t('ingredient.ice')}`,
      ];
    default:
      return [];
  }
};

export default function Menu({ showToast }: MenuProps) {
  const { addToCart } = useCart();
  const { t } = useLanguage();
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleAddToCart = (drink: typeof drinks[0], index: number) => {
    const tags = getDrinkTags(t, drink.id);
    addToCart({
      emoji: drink.emoji,
      name: t(drink.translationKey),
      desc: tags.join(' · '),
      type: 'menu',
    });

    showToast(t('toast.added'));

    // Animate the button
    const card = cardRefs.current[index];
    if (card) {
      const btn = card.querySelector('.add-btn');
      if (btn) {
        gsap.to(btn, {
          scale: 1.1,
          duration: 0.15,
          yoyo: true,
          repeat: 1,
        });
      }
    }
  };

  return (
    <section id="menu" className="py-20 md:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="section-title reveal">
          <span className="section-eyebrow">{t('menu.title')}</span>
          <h2 className="section-heading">
            5 <span className="text-gradient-mint">HITS</span>
          </h2>
        </div>

        {/* Price Banner */}
        <div className="reveal mb-12">
          <div className="glass-strong rounded-3xl p-6 md:p-8 border border-[#ffe234]/30 flex flex-col md:flex-row items-center justify-center gap-6">
            <div className="text-5xl md:text-6xl font-black text-[#ffe234] text-glow-lemon">
              {t('menu.price')}
              <span className="text-2xl md:text-3xl text-[#ffe234]/50 ml-2">{t('menu.currency').toUpperCase()}</span>
            </div>
            <div className="hidden md:block w-px h-16 bg-white/20" />
            <div className="text-center md:text-left">
              <div className="font-bold text-lg mb-1">{t('menu.priceBanner.title')}</div>
              <div className="text-white/50">{t('menu.priceBanner.desc')}</div>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drinks.map((drink, index) => {
            const colors = colorMap[drink.color];
            const tags = getDrinkTags(t, drink.id);
            return (
              <div
                key={drink.id}
                ref={(el) => { cardRefs.current[index] = el; }}
                className={`reveal card-mega ${colors.border} group`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Card Content - z-10 to be above ::before pseudo-element */}
                <div className="relative z-10 pointer-events-auto">
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                      {drink.emoji}
                    </span>
                    <span className="px-4 py-1 rounded-full glass text-sm font-black text-[#ffe234]">
                      {t('menu.price')} {t('menu.currency')}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className={`text-3xl font-black mb-3 ${colors.title}`}>
                    {t(drink.translationKey)}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 text-sm leading-relaxed mb-5">
                    {t(`${drink.translationKey}.desc`)}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tags.map((tag, i) => (
                      <span
                        key={i}
                        className={`px-3 py-1 rounded-full text-xs font-bold border ${colors.tagBorder} ${colors.tagText} bg-white/5`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Add Button */}
                  <button
                    onClick={() => handleAddToCart(drink, index)}
                    className="add-btn relative z-20 w-full py-4 rounded-2xl bg-white/5 border border-[#00e5a0]/30 text-[#00e5a0] font-bold flex items-center justify-center gap-2 hover:bg-[#00e5a0]/10 hover:border-[#00e5a0]/50 transition-all group/btn cursor-pointer"
                  >
                    <Plus className="w-5 h-5 group-hover/btn:rotate-90 transition-transform" />
                    <span>{t('menu.addToCart')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
