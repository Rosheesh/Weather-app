import { useState } from 'react';
import { Mail, Send } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <section className="content-page contact-page">
      <p className="eyebrow">GET IN TOUCH</p>

      <h1>
        Let’s talk<span>.</span>
      </h1>

      <p className="page-intro">
        Have a question or suggestion about RosishCast? Send a message using the form below.
      </p>

      <div className="contact-layout">
        <div className="contact-aside">
          <span className="contact-icon">
            <Mail size={25} />
          </span>

          <h2>We’d love to hear from you.</h2>

          <p>
            This demonstration form validates the required fields in the browser and displays a confirmation message. It does not send data to a server.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message…"
              required
            />
          </div>

          <button className="primary-button" type="submit">
            Send message <Send size={16} />
          </button>

          {submitted && (
            <p className="success-message" role="status">
              Thank you. Your message has been recorded in this demo.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}