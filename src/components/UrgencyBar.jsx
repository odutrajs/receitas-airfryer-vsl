import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Clock } from 'lucide-react';

export default function UrgencyBar() {
  const { t } = useTranslation();
  const [time, setTime] = useState('00:00:00');

  useEffect(() => {
    let endTime = localStorage.getItem('vsl_countdown_end');
    if (!endTime || Number(endTime) < Date.now()) {
      endTime = Date.now() + 24 * 60 * 60 * 1000;
      localStorage.setItem('vsl_countdown_end', String(endTime));
    }

    const tick = () => {
      const diff = Math.max(0, Number(endTime) - Date.now());
      const h = String(Math.floor(diff / 3600000)).padStart(2, '0');
      const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0');
      const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="urgency-bar">
      <span><Clock size={14} style={{ verticalAlign: 'middle', marginRight: 6 }} /> {t('urgency.text')} <strong>{time}</strong></span>
    </div>
  );
}
