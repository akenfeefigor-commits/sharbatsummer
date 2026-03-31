import { useLanguage } from '../context/LanguageContext';

export default function Marquee() {
  const { t } = useLanguage();

  const items = [
    { text: t('marquee.mojito'), highlight: true },
    { text: '·', highlight: false },
    { text: t('marquee.lemonade'), highlight: false },
    { text: '·', highlight: false },
    { text: t('marquee.cucumberTonic'), highlight: true },
    { text: '·', highlight: false },
    { text: t('marquee.strawberryMojito'), highlight: false },
    { text: '·', highlight: false },
    { text: t('marquee.pomegranateMint'), highlight: true },
    { text: '·', highlight: false },
    { text: t('marquee.price'), highlight: false },
    { text: '·', highlight: false },
    { text: 'SHARBAT', highlight: true },
    { text: '·', highlight: false },
    { text: t('marquee.myDrink'), highlight: false },
    { text: '·', highlight: false },
  ];

  return (
    <div className="marquee-container">
      <div className="marquee-content">
        {[...items, ...items].map((item, index) => (
          <span
            key={index}
            className={item.highlight ? 'highlight' : ''}
          >
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
