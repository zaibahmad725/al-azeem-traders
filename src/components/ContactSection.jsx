import './ContactSection.css';

const WHATSAPP_NUMBER = '923315866667';

function ContactSection() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="section-head">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Contact Us</h2>
        </div>

        <div className="contact-grid">

          <div className="contact-info">

            <div className="contact-item">
              <h4><span className="contact-icon">📛</span> Name</h4>
              <p>Adnan Azeem <br /> M.Usman Javaid</p>
            </div>

            <div className="contact-item">
              <h4><span className="contact-icon">📞</span> Phone</h4>
              <p>+92 331 5866667</p>
            </div>

            <div className="contact-item">
              <h4><span className="contact-icon">💬</span> WhatsApp</h4>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
              >
                Chat with us
              </a>

            </div>

            <div className="contact-item">
              <h4><span className="contact-icon">✉</span> Email</h4>
              <p>alazeemtraders6666@gmail.com</p>
            </div>

            <div className="contact-item">
              <h4><span className="contact-icon">📍</span> Address</h4>
              <p>
                Qadri Chamber, 1st Floor,<br />
                McLeod Road, Hall Road,<br />
                Lahore, Pakistan
              </p>
            </div>

            <div className="contact-item">
              <h4><span className="contact-icon">🕒</span> Working Hours</h4>
              <p>Monday - Saturday<br />10:00 AM - 8:00 PM</p>
            </div>

          </div>

          <div className="contact-map">
            <iframe
              title="Qadri Chamber Location"
              src="https://maps.google.com/maps?q=Qadri%20Chamber%20Hall%20Road%20Lahore&z=16&output=embed"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}

export default ContactSection;