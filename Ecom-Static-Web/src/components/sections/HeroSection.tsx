import { HERO_CONTENT } from '../../constants/content.constants';
import { ACCENT_CLASS_MAP } from '../../constants/theme.constants';
import { useTilt } from '../../hooks/useTilt';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { Icon } from '../common/Icon';

export function HeroSection() {
  const tilt = useTilt();

  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div>
          <Badge accent="violet">
            <Icon name="sparkles" size={14} />
            {HERO_CONTENT.badge}
          </Badge>

          <h1 className="hero-title">
            {HERO_CONTENT.headlineLead}{' '}
            <span className="gradient-text-primary">{HERO_CONTENT.headlineHighlight}</span>
          </h1>

          <p className="hero-description">{HERO_CONTENT.description}</p>

          <div className="hero-cta-row">
            <Button href={HERO_CONTENT.primaryCta.href}>
              {HERO_CONTENT.primaryCta.label}
              <Icon name="arrowRight" size={18} />
            </Button>
            <Button href={HERO_CONTENT.secondaryCta.href} variant="secondary">
              {HERO_CONTENT.secondaryCta.label}
            </Button>
          </div>

          <ul className="trust-list">
            {HERO_CONTENT.trustNotes.map((note) => (
              <li key={note}>
                <Icon name="checkCircle" size={16} className="trust-check-icon" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="preview-shell hero-tilt-card"
          aria-label="Platform live preview"
          style={tilt.style}
          onMouseMove={tilt.handleMouseMove}
          onMouseLeave={tilt.handleMouseLeave}
        >
          <div className="preview-topbar">
            <div className="preview-dots" aria-hidden="true">
              <span className="preview-dot preview-dot-1" />
              <span className="preview-dot preview-dot-2" />
              <span className="preview-dot preview-dot-3" />
            </div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
              {HERO_CONTENT.previewCard.header}
            </span>
            <span className="preview-status">{HERO_CONTENT.previewCard.status}</span>
          </div>

          <div className="preview-stats">
            {HERO_CONTENT.previewCard.stats.map((stat) => (
              <div key={stat.label} className={`preview-stat-box ${ACCENT_CLASS_MAP[stat.accent]}`}>
                <div className="preview-stat-label">{stat.label}</div>
                <div className="preview-stat-val">{stat.value}</div>
                <div className="preview-stat-trend">{stat.change}</div>
              </div>
            ))}
          </div>

          <div className="preview-rows">
            {HERO_CONTENT.previewCard.orders.map((order) => (
              <div key={order.id} className={`preview-row ${ACCENT_CLASS_MAP[order.accent]}`}>
                <div>
                  <div className="preview-row-title">{order.customer}</div>
                  <div className="preview-row-sub">
                    {order.id} · {order.amount}
                  </div>
                </div>
                <span className="preview-row-pill">{order.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
