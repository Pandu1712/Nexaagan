import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const CONTACT_FORM_ID = 'contact-form';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  // Stop the browser from restoring an old scroll position on reload/back,
  // which can leave the page hero tucked under the fixed header.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  // The workforce request form lives only on the home page. Any "#contact-form"
  // link on a page without the form is sent to the home page form instead.
  useEffect(() => {
    const handleClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = e.target.closest?.('a[href]');
      if (!anchor) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.hash !== `#${CONTACT_FORM_ID}`) return;
      if (document.getElementById(CONTACT_FORM_ID)) return; // form is on this page: default behaviour
      e.preventDefault();
      navigate(`/#${CONTACT_FORM_ID}`);
    };
    document.addEventListener('click', handleClick, true);
    return () => document.removeEventListener('click', handleClick, true);
  }, [navigate]);

  return null;
}
