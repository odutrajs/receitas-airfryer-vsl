import { useTranslation } from 'react-i18next';
import { Smartphone, Monitor, Printer, Zap } from 'lucide-react';
import FadeIn from './FadeIn';

const DELIVERY_ICONS = [
  <Smartphone size={36} strokeWidth={1.5} />,
  <Monitor size={36} strokeWidth={1.5} />,
  <Printer size={36} strokeWidth={1.5} />,
  <Zap size={36} strokeWidth={1.5} />,
];

export default function DeliverySection() {
  const { t } = useTranslation();
  const items = t('delivery.items', { returnObjects: true });

  return (
    <section className="section section--warm" id="recebimento">
      <div className="container">
        <h2 className="section-title">{t('delivery.title')}</h2>
        <p className="section-desc">{t('delivery.desc')}</p>
        <div className="delivery-grid">
          {items.map((item, i) => (
            <FadeIn key={i}>
              <div className="delivery-item">
                <div className="delivery-icon">{DELIVERY_ICONS[i]}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
