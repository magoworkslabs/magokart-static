import { useState } from 'react';
import { SHOWCASE_SECTION, SHOWCASE_TABS } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import type { ShowcaseTab } from '../../types/site.types';
import { Badge } from '../common/Badge';
import { Icon } from '../common/Icon';
import { SectionHeader } from '../common/SectionHeader';

export function ShowcaseSection() {
  const defaultTabId: ShowcaseTab['id'] = SHOWCASE_TABS[0]?.id ?? 'storefront';
  const [activeTabId, setActiveTabId] = useState<ShowcaseTab['id']>(defaultTabId);

  const activeTab = SHOWCASE_TABS.find((t) => t.id === activeTabId) ?? SHOWCASE_TABS[0];

  if (!activeTab) {
    return null;
  }

  return (
    <section id="showcase" className="section section-subtle">
      <div className="container">
        <SectionHeader
          eyebrow={SHOWCASE_SECTION.eyebrow}
          title={SHOWCASE_SECTION.title}
          subtitle={SHOWCASE_SECTION.subtitle}
          accent="teal"
        />

        <div className="tabs-bar" role="tablist" aria-label="Platform views">
          {SHOWCASE_TABS.map((tab) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${tab.id}`}
                id={`tab-${tab.id}`}
                className={`tab-btn ${isSelected ? 'tab-btn-active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                <Icon name={tab.icon} size={17} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          className={`showcase-panel ${ACCENT_CLASS_MAP[activeTab.accent]}`}
        >
          <div className="showcase-copy">
            <Badge accent={activeTab.accent}>{activeTab.badge}</Badge>
            <h3>{activeTab.title}</h3>
            <p>{activeTab.description}</p>
            <ul className="showcase-bullets">
              {activeTab.bullets.map((bullet) => (
                <li key={bullet}>
                  <Icon name="checkCircle" size={18} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="preview-shell" style={{ boxShadow: 'var(--shadow-sm)' }}>
            <div className="preview-topbar">
              <div className="preview-dots" aria-hidden="true">
                <span className="preview-dot preview-dot-1" />
                <span className="preview-dot preview-dot-2" />
                <span className="preview-dot preview-dot-3" />
              </div>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                {activeTab.preview.headerLabel}
              </span>
              <span className="preview-status">{activeTab.preview.statusLabel}</span>
            </div>

            <div className="preview-stats">
              {activeTab.preview.metrics.map((metric) => (
                <div key={metric.label} className="preview-stat-box">
                  <div className="preview-stat-label">{metric.label}</div>
                  <div className="preview-stat-val">{metric.value}</div>
                  <div className="preview-stat-trend">{metric.trend}</div>
                </div>
              ))}
            </div>

            <div className="preview-rows">
              {activeTab.preview.rows.map((row) => (
                <div key={row.id} className={`preview-row ${ACCENT_CLASS_MAP[row.accent]}`}>
                  <div>
                    <div className="preview-row-title">{row.title}</div>
                    <div className="preview-row-sub">{row.subtitle}</div>
                  </div>
                  <span className="preview-row-pill">{row.meta}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
