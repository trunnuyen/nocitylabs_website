export const metadata = {
  title: "Contact - Nocity Labs",
  description: "Get in touch with us.",
};

export default function ContactPage() {
  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }} className="animate-fade-in">
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Get in Touch</h1>
        <p style={{ marginBottom: '2rem', margin: '0 auto 2rem auto' }}>
          I'm currently available for freelance work and full-time opportunities.
          Send me a message and I'll get back to you as soon as possible.
        </p>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', background: 'var(--card-bg)', padding: '2rem', borderRadius: '1rem', border: '1px solid var(--card-border)', textAlign: 'left' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Name</label>
            <input type="text" required style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Email</label>
            <input type="email" required style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)' }} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label>Message</label>
            <textarea required rows={5} style={{ padding: '0.75rem', borderRadius: '0.5rem', background: 'transparent', border: '1px solid var(--card-border)', color: 'var(--text-primary)', fontFamily: 'inherit' }} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
