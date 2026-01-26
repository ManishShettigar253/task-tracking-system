/* eslint-disable max-lines-per-function */
import './Footer.css';

const Footer = () => {

  const footerSections = [
    {
      title: 'Quick Links',
      links: [
        { label: 'About', url: '/home#about' },
        { label: 'Team', url: '/home#team' },
        { label: 'Tasks', url: '/tasks' },
      ],
    },
    {
      title: 'Contact Us',
      links: [
        { label: 'IBM India Software Labs - Data & AI', url: '#' },
        { label: 'Email: contact@ibm.com', url: 'mailto:contact@ibm.com' },
        { label: 'Toll Free: 1-800-426–7378', url: '#' },
      ],
    },
    {
      title: 'Follow Us',
      links: [
        { label: 'LinkedIn', url: 'https://www.linkedin.com/company/ibm/' },
        { label: 'Instagram', url: 'https://www.instagram.com/ibm/' },
        { label: 'X (Twitter)', url: 'https://x.com/ibm' },
        { label: 'YouTube', url: 'https://www.youtube.com/@IBM' },
        { label: 'GitHub', url: 'https://github.com/IBM' },
      ],
    },
  ];

  return (
    <footer className="cds--footer">
      <div className="cds--footer__container">
         <div className="cds--footer__logo-section">
            <h1 className="ibm-logo-text">IBM</h1>
         </div>
        
        <div className="cds--footer__columns">
          {footerSections.map((section) => (
            <div key={section.title} className="cds--footer__column">
              <h4 className="footer-column-title">{section.title}</h4>
              <nav className="footer-links">
                {section.links.map((link) => (
                  <a key={link.label} href={link.url} className="footer-link">
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>
          ))}
          <div className="cds--footer__column address-column">
             <h4 className="footer-column-title">Location</h4>
             <p className="footer-text">
                Brigade, World Trade Center, 5 - 8 Tower-B, Infopark Campus, Infopark, Kakkanad, Kerala 682030
             </p>
          </div>
        </div>

        <div className="cds--footer__bottom-section">
          <div className="bottom-links-container">
            <div className="bottom-links">
              <a href="#">Contact IBM</a>
              <a href="#">Privacy</a>
              <a href="#">Terms of use</a>
              <a href="#">Accessibility</a>
              <a href="#">Cookie Preferences</a>
            </div>
            <div className="copyright">
              <p>© 2024 Intern Project - IBM</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
