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
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6798.962644516268!2d74.30930949357908!3d31.5658463!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39191bbad3e1b053%3A0x3da87587a56c11d9!2sQadri%20Chamber!5e0!3m2!1sen!2sus!4v1784302944069!5m2!1sen!2sus"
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