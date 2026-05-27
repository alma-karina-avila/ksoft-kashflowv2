import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import monthlySummaryIcon from '../assets/monthlysummary.svg';
import appLogo from '../assets/logo.png';
import expensesIcon from '../assets/expenses.svg';
import incomesIcon from '../assets/incomes.svg';
import paymentsIcon from '../assets/payments.svg';
import categoryIcon from '../assets/category.svg';
import esIcon from '../assets/es.svg';
import enIcon from '../assets/en.svg';

interface SidebarItemProps {
  item: { path: string; label: string; icon: string };
  active: boolean;
}

const SidebarItem = ({ item, active }: SidebarItemProps) => (
  <li>
    <Link
      to={item.path}
      className={`sidebar-link ${active ? 'active' : ''}`}
    >
      <img
        className="menu-icon"
        src={item.icon}
        alt=""
        aria-hidden="true"
      />
      <span>{item.label}</span>
    </Link>
  </li>
);

const Sidebar = () => {
  const { t, i18n } = useTranslation();
  const location = useLocation();

  const menuItems = [
    { path: '/', label: t('menu.monthlysummary'), icon: monthlySummaryIcon },
    { path: '/expenses', label: t('menu.expenses'), icon: expensesIcon },
    { path: '/incomes', label: t('menu.incomes'), icon: incomesIcon },
    { path: '/payments', label: t('menu.payments'), icon: paymentsIcon },
  ];

  const categoryItems = [
    { path: '/expense-categories', label: t('menu.expensescategories'), icon: categoryIcon },
    { path: '/payment-categories', label: t('menu.paymentscategories'), icon: categoryIcon },
    { path: '/income-categories', label: t('menu.incomecategories'), icon: categoryIcon },
  ];

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <aside className="sidebar">
      {/* HEADER */}
      <div className="sidebar-header">
        <div className="sidebar-brand">
          <div className="sidebar-logo-mark">
            <img src={appLogo} alt="Logo" />
          </div>
          <div className="sidebar-brand-text">
            <h2>{t('app.title')}</h2>
            <span>{t('app.subtitle')}</span>
          </div>
        </div>

        <div className="language-selector">
          <button
            onClick={() => changeLanguage('es')}
            className={`language-button ${i18n.language === 'es' ? 'active' : ''}`}
            aria-label="Español"
            title="Español"
          >
            <img className="language-icon" src={esIcon} alt="" aria-hidden="true" />
          </button>
          <button
            onClick={() => changeLanguage('en')}
            className={`language-button ${i18n.language === 'en' ? 'active' : ''}`}
            aria-label="English"
            title="English"
          >
            <img className="language-icon" src={enIcon} alt="" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* CONTENT */}
      <div className="sidebar-content">
        {/* MAIN NAVIGATION GROUP */}
        <div className="sidebar-group">
          <div className="sidebar-section-title">Main</div>
          <nav aria-label="Main navigation">
            <ul className="sidebar-menu">
              {menuItems.map((item) => (
                <SidebarItem
                  key={item.path}
                  item={item}
                  active={isActive(item.path)}
                />
              ))}
            </ul>
          </nav>
        </div>

        {/* DIVIDER */}
        <div className="sidebar-divider" />

        {/* CATEGORIES NAVIGATION GROUP */}
        <div className="sidebar-group">
          <div className="sidebar-section-title">Categories</div>
          <nav aria-label="Category navigation">
            <ul className="sidebar-menu">
              {categoryItems.map((item) => (
                <SidebarItem
                  key={item.path}
                  item={item}
                  active={isActive(item.path)}
                />
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* FOOTER */}
      <div className="sidebar-footer">
        <span className="sidebar-footer-text">
          &copy; {new Date().getFullYear()} {t('app.title')}
        </span>
      </div>
    </aside>
  );
};

export default Sidebar;


