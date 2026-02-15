import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { useTranslation } from "../../hooks/useTranslation";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold-400">
              {t('footer.title')}
            </h3>
            <p className="text-gray-300 mb-4">
              {t('footer.description')}
            </p>
            <img
              src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_300,w_300,f_auto,q_auto/13987186/961198_854390.png"
              alt={t('footer.logoAlt')}
              className="h-20 w-auto"
            />
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold-400">
              {t('footer.quickLinks')}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-gold-400 transition-colors"
                >
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-gray-300 hover:text-gold-400 transition-colors"
                >
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link
                  to="/menu"
                  className="text-gray-300 hover:text-gold-400 transition-colors"
                >
                  {t('nav.menu')}
                </Link>
              </li>
              <li>
                <Link
                  to="/branches"
                  className="text-gray-300 hover:text-gold-400 transition-colors"
                >
                  {t('nav.branches')}
                </Link>
              </li>
              <li>
                <Link
                  to="/celebrities"
                  className="text-gray-300 hover:text-gold-400 transition-colors"
                >
                  {t('nav.celebrities')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold-400">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 space-x-reverse">
                <FiPhone className="text-gold-400" />
                <span className="text-gray-300">{t('footer.phone')}</span>
              </li>
              <li className="flex items-center space-x-3 space-x-reverse">
                <FiMail className="text-gold-400" />
                <span className="text-gray-300">{t('footer.email')}</span>
              </li>
              <li className="flex items-center space-x-3 space-x-reverse">
                <FiMapPin className="text-gold-400" />
                <span className="text-gray-300">{t('footer.branchesText')}</span>
              </li>
            </ul>
          </div>

          {/* Working Hours & Social */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-gold-400">
              {t('footer.workingHours')}
            </h3>
            <p className="text-gray-300 mb-4">
              {t('footer.workingHoursText')}
            </p>

            <h3 className="text-xl font-bold mb-4 text-gold-400">{t('footer.followUs')}</h3>
            <div className="flex space-x-4 space-x-reverse">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-gold-400 transition-colors"
              >
                <FiFacebook size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-gold-400 transition-colors"
              >
                <FiInstagram size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-gold-400 transition-colors"
              >
                <FiTwitter size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
