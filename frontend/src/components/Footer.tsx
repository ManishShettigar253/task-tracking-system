/* eslint-disable max-lines-per-function */
import './Footer.css'; // Import the CSS file

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const companyDetails = [
    {
      label:
        'Address: Brigade, World Trade Center, 5 - 8 Tower-B, Infopark Campus, Infopark, Kakkanad, Kerala 682030',
      url: '#',
    },
    { label: 'IBM India Software Labs - Data & AI' },
    { label: 'Email: contact@ibm.com', url: 'mailto:contact@ibm.com' },
    { label: 'Toll Free: 1-800-426–7378 | Tel:+1-303-939-1414' },
  ];

  const socialLinks = [
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/company/ibm/mycompany/verification/',
      icon: 'fab fa-linkedin',
    },
    { label: 'Instagram', url: 'https://www.instagram.com/ibm/?hl=en', icon: 'fab fa-instagram' },
    { label: 'Twitter', url: 'https://x.com/ibm?lang=en', icon: 'fab fa-twitter' },
    { label: 'GitHub', url: 'https://github.com/IBM', icon: 'fab fa-github' },
    { label: 'YouTube', url: 'https://www.youtube.com/@IBM', icon: 'fab fa-youtube' },
  ];

  return (
    <footer className="cds--footer">
      <div className="cds--footer__container">
        <div className="cds--footer__content">
          <div className="cds--footer__columns">
            {/* Contact Details Column */}
            <div className="cds--footer__contact">
              <h4>Contact Us</h4>
              <br />
              {companyDetails.map((detail) => (
                <a key={detail.label} href={detail.url} className="cds--footer__contact-link">
                  {detail.label}
                </a>
              ))}
            </div>

            {/* Social Links Column */}
            <div className="cds--footer__social">
              <h4>Follow Us</h4>
              <nav className="cds--footer__social-links">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    className="cds--footer__social-link"
                    aria-label={link.label}>
                    <i className={link.icon}></i>
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="cds--footer__divider">
            <div className="cds--footer__copyright">
              <p>© {currentYear} Intern Project - IBM</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
