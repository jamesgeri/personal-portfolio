import { useState } from 'react';
import { NOTEBOOK_CONTENT } from '../../data/notebook';

export function ContactPage() {
  const { contact } = NOTEBOOK_CONTENT;
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <article className="ruled-page ruled-page--left">
      <header className="page-header">
        <span className="page-section-kicker">{contact.sectionLabel}</span>
        <span className="page-folio">{contact.pageNumber}</span>
      </header>

      <div className="page-body">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
          <div>
            <h2 className="page-heading">{contact.heading}</h2>
            <p className="page-subhead">{contact.location}</p>
          </div>

          <div className="page-prose">
            <p>{contact.intro}</p>
          </div>

          <div className="calling-card">
            {contact.links.map((item) => (
              <div className="calling-card-row" key={item.label}>
                <span className="calling-card-label">{item.label}</span>
                <a
                  href={item.href}
                  className="calling-card-link"
                  data-no-flip="true"
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  {item.display}
                </a>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="copy-email-btn"
            data-no-flip="true"
            onClick={handleCopy}
          >
            <span>{copied ? 'Email copied to clipboard' : `Copy ${contact.email}`}</span>
            <span aria-hidden="true">{copied ? '✓' : '⎘'}</span>
          </button>
        </div>

        <div className="contact-signoff">
          <p className="inside-cover-note">{contact.closingNote}</p>
          <p className="contact-signature">{contact.signature}</p>
        </div>
      </div>
    </article>
  );
}
