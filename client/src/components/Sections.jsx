import { gym, about, services, plans, trainers, gallery, images, mapSrc, directionsHref } from '../config.js';

export function Section({ id, title, intro, children, alt }) {
  return (
    <section id={id} className={alt ? 'section alt' : 'section'}>
      <div className="container">
        <h2>{title}</h2>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function Hero({ onJoin }) {
  return (
    <section id="home" className="hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(14,14,14,.92) 30%, rgba(14,14,14,.35)), url(${images.hero})` }}>
      <div className="container hero-inner">
        <p className="rating">★ {gym.rating.toFixed(1)} on Google · {gym.reviews} reviews</p>
        <h1>Start Your Fitness Journey Today</h1>
        <p className="lead">{gym.name} in Bareilly: modern equipment, certified trainers and a clean, comfortable space to train. {gym.tagline}</p>
        <div className="actions">
          <button className="btn" onClick={onJoin}>Join Now</button>
          <a className="btn btn-ghost" href="#plans">View Membership</a>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" title={`About ${gym.name}`}>
      <div className="about">
        <div>
          {about.text.map((t) => <p key={t}>{t}</p>)}
          <h3>Facilities</h3>
          <ul className="ticks">{about.facilities.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
        <div className="about-photos">
          {about.photos.map((p) => <img key={p} src={p} alt={`${gym.name} gym floor`} loading="lazy" />)}
        </div>
      </div>
    </Section>
  );
}

export function Services() {
  return (
    <Section id="services" title="Our Services" alt>
      <div className="grid services">
        {services.map((s) => (
          <article key={s.title} className="card">
            <img src={s.img} alt={s.title} loading="lazy" />
            <div className="card-body"><h3>{s.title}</h3><p>{s.text}</p></div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Plans({ onJoin }) {
  return (
    <Section id="plans" title="Membership Plans" intro="Pick a plan and book on WhatsApp. No online payment: pay at the gym.">
      <div className="grid plans">
        {plans.map((p) => (
          <article key={p.name} className={p.popular ? 'plan popular' : 'plan'}>
            {p.popular && <span className="badge">Most chosen</span>}
            <h3>{p.name}</h3>
            <p className="price">{p.price}</p>
            <p className="muted">{p.duration}</p>
            <ul className="ticks">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <button className="btn full" onClick={() => onJoin(p.name)}>Join Now</button>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Trainers() {
  return (
    <Section id="trainers" title="Our Trainers" intro="Certified trainers who guide you on form, workouts and nutrition." alt>
      <div className="grid trainers">
        {trainers.map((t, i) => (
          <article key={i} className="trainer">
            {t.photo ? <img src={t.photo} alt={t.name} loading="lazy" /> : <div className="avatar" aria-hidden="true">{t.name.charAt(0)}</div>}
            <h3>{t.name}</h3>
            <p className="muted">{t.role}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Gallery() {
  return (
    <Section id="gallery" title="Gym Gallery">
      <div className="gallery">
        {gallery.map((g) => <img key={g} src={g} alt={`Inside ${gym.name}`} loading="lazy" />)}
      </div>
    </Section>
  );
}

export function Location() {
  return (
    <Section id="location" title="Find Us" alt>
      <div className="location">
        <div>
          <p className="address">{gym.address}</p>
          <p className="muted">{gym.hours.map((h) => `${h.days}: ${h.time}`).join(' · ')}</p>
          <a className="btn" href={directionsHref} target="_blank" rel="noopener noreferrer">Get Directions</a>
        </div>
        <div className="map">
          <iframe title={`${gym.name} on Google Maps`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" title="Contact Us">
      <div className="contact">
        <dl>
          <div><dt>Phone</dt><dd><a href={`tel:${gym.phone}`}>{gym.phoneDisplay}</a></dd></div>
          <div><dt>WhatsApp</dt><dd><a href={`https://wa.me/${gym.whatsapp}`} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${gym.email}`}>{gym.email}</a></dd></div>
          <div><dt>Hours</dt><dd>{gym.hours.map((h) => <span key={h.days}>{h.days}: {h.time}</span>)}</dd></div>
          <div><dt>Address</dt><dd>{gym.address}</dd></div>
        </dl>
        <div className="social">
          {gym.social.map((s) => <a key={s.label} className="btn btn-ghost" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a>)}
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return <footer className="footer"><div className="container">© {new Date().getFullYear()} {gym.name}, Bareilly</div></footer>;
}
