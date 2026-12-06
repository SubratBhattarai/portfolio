import './Contact.css';
import { useState } from 'react';
import { FiCheck, FiCopy, FiGithub, FiLinkedin, FiSend, FiArrowUpRight } from 'react-icons/fi';
import { useMail } from '../../hooks/useMail';
import useCopyEmail from '../../hooks/useCopyEmail';
import useMagnetic from '../../hooks/useMagnetic';
import { EMAIL, PROFILE, SOCIALS } from '../../data/portfolio';

const DEFAULT_SUBJECT = 'Hello from your portfolio';
const SOCIAL_ICONS = { github: FiGithub, linkedin: FiLinkedin };

export default function Contact() {
  const { openMail } = useMail();
  const { copied, copy } = useCopyEmail();
  const sendRef = useMagnetic();
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const [error, setError] = useState('');

  const update = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.message.trim()) {
      setError('Write a message first, then pick your mail app.');
      return;
    }
    const signature = form.name.trim() ? `\n\n— ${form.name.trim()}` : '';
    openMail({ subject: form.subject.trim() || DEFAULT_SUBJECT, body: `${form.message.trim()}${signature}` });
  };

  return (
    <section className="section co-section" id="contact">
      <div className="section-head">
        <h2 className="section-title">
          <span className="prompt">~/</span>contact
        </h2>
        <p className="section-note">
          Write your note here and it opens in Outlook, Gmail or your mail app, ready to send to me.
        </p>
      </div>

      <div className="co-grid">
        <form className="window co-compose" onSubmit={submit} noValidate>
          <div className="window-bar">
            <span className="window-dots" aria-hidden="true"><span /><span /><span /></span>
            new message
          </div>

          <div className="co-field co-field--static">
            <span className="co-label">To</span>
            <span className="co-to">{EMAIL}</span>
            <button type="button" className="co-copy" onClick={copy} aria-label="Copy email address">
              {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <label className="co-field">
            <span className="co-label">From</span>
            <input name="name" value={form.name} onChange={update} placeholder="Your name" autoComplete="name" />
          </label>
          <label className="co-field">
            <span className="co-label">Subject</span>
            <input name="subject" value={form.subject} onChange={update} placeholder={DEFAULT_SUBJECT} />
          </label>
          <label className="co-field co-field--area">
            <span className="sr-only">Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={update}
              rows={7}
              placeholder="Hi Subrat, I'd like to talk about an internship on our ML team…"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? 'co-error' : undefined}
            />
          </label>

          <div className="co-actions">
            {error ? (
              <p className="co-error" id="co-error" role="alert">{error}</p>
            ) : (
              <p className="co-hint">You'll choose Outlook, Gmail or your mail app next.</p>
            )}
            <button ref={sendRef} type="submit" className="btn btn--primary">
              <FiSend aria-hidden="true" /> Choose mail app
            </button>
          </div>
        </form>

        <div className="co-side">
          <dl className="co-facts">
            <div>
              <dt>location</dt>
              <dd>{PROFILE.location}</dd>
            </div>
            <div>
              <dt>status</dt>
              <dd className="co-status">{PROFILE.status}</dd>
            </div>
            <div>
              <dt>email</dt>
              <dd>
                <button className="co-inline-mail" onClick={() => openMail()}>{EMAIL}</button>
              </dd>
            </div>
          </dl>
          <ul className="co-socials">
            {SOCIALS.map(({ id, label, href }) => {
              const Icon = SOCIAL_ICONS[id];
              return (
                <li key={id}>
                  <a href={href} target="_blank" rel="noreferrer" className="co-social">
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                    <FiArrowUpRight className="co-social-arrow" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className="co-footer">
        <span>© {new Date().getFullYear()} Subrat Bhattarai</span>
        <span>Built with React and a canvas full of neurons. Deployed on GitHub Pages.</span>
      </footer>
    </section>
  );
}
