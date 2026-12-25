import { type ChangeEvent, type FormEvent, useState } from 'react';
import { Mail } from 'lucide-react';
import { BRAND_CONFIG } from '../../constants/brand.constants';
import { CONTACT_SECTION } from '../../constants/content.constants';
import { SECURITY_CONFIG } from '../../constants/security.constants';
import type { ContactFormErrors, ContactFormState } from '../../types/site.types';
import { buildSafeMailtoUrl, validateContactForm } from '../../utils/security';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';
import { CustomSelect } from '../common/CustomSelect';
import { Icon } from '../common/Icon';

const INITIAL_FORM_STATE: ContactFormState = {
  name: '',
  email: '',
  businessType: '',
  message: '',
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ): void => {
    const { name, value } = event.target;
    const field = name as keyof ContactFormState;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
    event.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = (): void => {
    setValues(INITIAL_FORM_STATE);
    setErrors({});
    setSubmitted(false);
  };

  const mailtoUrl = buildSafeMailtoUrl(BRAND_CONFIG.email, values);

  return (
    <section id="contact" className="section section-subtle">
      <div className="container contact-grid">
        <div>
          <Badge accent="coral">{CONTACT_SECTION.eyebrow}</Badge>
          <h2 style={{ fontSize: 'clamp(1.9rem, 3.8vw, 2.75rem)', marginTop: '0.9rem', marginBottom: '0.85rem' }}>
            {CONTACT_SECTION.title}
          </h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '1.05rem', maxWidth: '480px' }}>
            {CONTACT_SECTION.subtitle}
          </p>

          <div className="contact-info-list">
            <div className="contact-info-item accent-violet">
              <div className="icon-box" style={{ width: '42px', height: '42px' }}>
                <Mail size={19} aria-hidden="true" />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  Direct Email
                </div>
                <a href={`mailto:${BRAND_CONFIG.email}`} style={{ fontWeight: 600 }}>
                  {BRAND_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="contact-info-item accent-teal">
              <div className="icon-box" style={{ width: '42px', height: '42px' }}>
                <Icon name="shieldCheck" size={19} />
              </div>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  Open Engineering
                </div>
                <a
                  href={BRAND_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600 }}
                >
                  github.com/{BRAND_CONFIG.githubHandle.replace('@', '')}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-card">
          {submitted ? (
            <div className="form-success accent-teal">
              <div className="icon-box" style={{ marginInline: 'auto' }}>
                <Icon name="checkCircle" size={24} />
              </div>
              <h3>{CONTACT_SECTION.successTitle}</h3>
              <p>{CONTACT_SECTION.successDescription}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                <Button href={mailtoUrl}>{CONTACT_SECTION.emailCtaLabel}</Button>
                <Button variant="secondary" onClick={handleReset}>
                  Edit Inquiry
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="contact-name" className="form-label">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  maxLength={SECURITY_CONFIG.limits.nameMax}
                  className={`form-control ${errors.name ? 'form-control-error' : ''}`}
                  value={values.name}
                  onChange={handleFieldChange}
                  placeholder="Your name"
                />
                {errors.name ? <span className="form-error">{errors.name}</span> : null}
              </div>

              <div className="form-group">
                <label htmlFor="contact-email" className="form-label">
                  Work Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={SECURITY_CONFIG.limits.emailMax}
                  className={`form-control ${errors.email ? 'form-control-error' : ''}`}
                  value={values.email}
                  onChange={handleFieldChange}
                  placeholder="you@company.com"
                />
                {errors.email ? <span className="form-error">{errors.email}</span> : null}
              </div>

              <div className="form-group">
                <label id="contact-business-label" htmlFor="contact-business" className="form-label">
                  Business Type
                </label>
                <CustomSelect
                  id="contact-business"
                  name="businessType"
                  labelId="contact-business-label"
                  value={values.businessType}
                  placeholder="Select your business type"
                  options={CONTACT_SECTION.businessTypes}
                  hasError={Boolean(errors.businessType)}
                  onChange={(nextValue) => {
                    setValues((prev) => ({ ...prev, businessType: nextValue }));
                    if (errors.businessType) {
                      setErrors((prev) => ({ ...prev, businessType: undefined }));
                    }
                  }}
                />
                {errors.businessType ? <span className="form-error">{errors.businessType}</span> : null}
              </div>

              <div className="form-group">
                <label htmlFor="contact-message" className="form-label">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={SECURITY_CONFIG.limits.messageMax}
                  className={`form-control ${errors.message ? 'form-control-error' : ''}`}
                  value={values.message}
                  onChange={handleFieldChange}
                  placeholder="Tell us about your products, target markets, and timeline..."
                />
                {errors.message ? <span className="form-error">{errors.message}</span> : null}
              </div>

              <Button type="submit" className="btn-full" >
                {CONTACT_SECTION.submitLabel}
                <Icon name="arrowRight" size={18} />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
