import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-logo">MovieBoxCamer</span>
          <p>Discover your next favorite movie or book</p>
        </div>
        
        <div className="footer-center">
          <p>Powered by TMDb & Google Books API</p>
        </div>

        <div className="footer-right">
          <p className="designer">
            Designed by <span className="highlight">Bleskim</span>
          </p>
          <p className="copyright">© {currentYear} All rights reserved 10-25-2025 at 4:14am</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;