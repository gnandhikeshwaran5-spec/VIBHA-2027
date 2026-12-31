import vcetLogo from '../../assets/images/logos/vcet.png';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <div className="footer-group">
          <a href="#home" className="footer-brand">
            <img src={vcetLogo} alt="" width="376" height="482" />
            VCET
          </a>
          <p>VIBHA’27 – A Startup Conclave</p>
        </div>
        <div className="footer-group footer-links">
          <a href="#agenda">Agenda</a>
          <a href="#registration">Registration</a>
          <a href="#home">Back to Top</a>
        </div>
      </div>
    </footer>
  );
}
