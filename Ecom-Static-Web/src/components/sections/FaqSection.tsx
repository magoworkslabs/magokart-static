import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS, FAQ_SECTION } from '../../constants/content.constants';
import { SectionHeader } from '../common/SectionHeader';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string): void => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section">
      <div className="container">
        <SectionHeader
          eyebrow={FAQ_SECTION.eyebrow}
          title={FAQ_SECTION.title}
          subtitle={FAQ_SECTION.subtitle}
          accent="teal"
        />

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className={`faq-item ${isOpen ? 'faq-item-open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={`answer-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    style={{
                      flexShrink: 0,
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 200ms ease',
                    }}
                  />
                </button>
                <div
                  id={`answer-${item.id}`}
                  className={`faq-panel ${isOpen ? 'faq-panel-open' : ''}`}
                  role="region"
                  aria-hidden={!isOpen}
                >
                  <div className="faq-panel-inner">
                    <div className="faq-answer">{item.answer}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
