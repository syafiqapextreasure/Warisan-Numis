(() => {
  const stream = document.currentScript.dataset.stream;
  const key = 'wv-analytics-choice';
  const english = document.documentElement.lang === 'en';
  const settings = document.getElementById('analytics-settings');
  const browserOptOut = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
  let choice;
  let started = false;
  try { choice = localStorage.getItem(key); } catch {}

  function tag() { window.dataLayer.push(arguments); }

  function start() {
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    tag('consent', 'default', {
      analytics_storage: choice === 'allow' ? 'granted' : 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    tag('js', new Date());
    let referrer = '';
    if (document.referrer) referrer = new URL(document.referrer).origin;
    tag('config', stream, {
      page_location: location.origin + location.pathname, page_referrer: referrer,
      allow_google_signals: false, allow_ad_personalization_signals: false
    });
    const loader = document.createElement('script');
    loader.async = true;
    loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + stream;
    document.head.append(loader);
    document.addEventListener('click', trackEnquiry);
    document.addEventListener('auxclick', event => {
      if (event.button === 1) trackEnquiry(event);
    });
  }

  function trackEnquiry(event) {
    const link = event.target.closest?.('a[href]');
    if (!link || choice === 'decline' || event.defaultPrevented) return;
    const product = link.origin === location.origin && /^\/(ms|en)\/beli\//.test(link.pathname);
    const contact = link.origin === 'https://wa.me' && /^\/\d+\/?$/.test(link.pathname);
    if (!product && !contact) return;

    const params = {send_to: stream, enquiry_type: product ? 'product' : 'contact'};
    if (event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
        (!link.target || link.target === '_self')) {
      event.preventDefault();
      const destination = link.href;
      let navigated = false;
      const proceed = () => {
        if (navigated) return;
        navigated = true;
        clearTimeout(fallback);
        location.assign(destination);
      };
      // Continue even when an extension blocks Google or the network stalls.
      const fallback = setTimeout(proceed, 750);
      params.event_callback = proceed;
      params.event_timeout = 750;
    }
    tag('event', 'whatsapp_enquiry_click', params);
  }

  function promptChoice() {
    if (document.getElementById('analytics-choice')) return;
    const panel = document.createElement('section');
    panel.id = 'analytics-choice';
    panel.setAttribute('aria-label', english ? 'Analytics preferences' : 'Pilihan analitik');
    panel.style.cssText = 'position:fixed;z-index:10000;bottom:12px;left:12px;box-sizing:border-box;width:min(380px,calc(100% - 24px));padding:16px 18px;border:1px solid #b89a61;border-radius:10px;background:#0c251d;color:#fff3d7;box-shadow:0 4px 20px #0006;font:16px/1.45 system-ui,sans-serif;text-align:left';
    const message = document.createElement('p');
    message.style.cssText = 'margin:0 0 10px;font:inherit;color:inherit';
    message.textContent = english ? 'May we use Google Analytics cookies to measure page visits and enquiry clicks?' : 'Benarkan kuki Google Analytics untuk mengukur lawatan halaman dan klik pertanyaan?';
    panel.append(message);
    for (const [value, label] of [['allow', english ? 'Allow' : 'Benarkan'], ['decline', english ? 'Decline' : 'Tolak']]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.style.cssText = 'margin-right:8px;min-height:44px;padding:6px 16px;border-radius:6px;border:1px solid #d8b779;background:#17372c;color:#fff3d7;font:inherit;cursor:pointer';
      button.onclick = () => {
        choice = value;
        try { localStorage.setItem(key, value); } catch {}
        panel.remove();
        settings?.focus();
        if (value === 'allow') {
          if (started) tag('consent', 'update', {analytics_storage: 'granted'});
          else start();
        }
        else if (started) {
          window['ga-disable-' + stream] = true;
          location.reload();
        }
      };
      panel.append(button);
    }
    document.body.append(panel);
    if (settings === document.activeElement) panel.querySelector('button').focus();
  }

  if (settings) {
    settings.hidden = false;
    settings.addEventListener('click', promptChoice);
  }
  if (choice === 'allow' || (choice !== 'decline' && !browserOptOut)) start();
})();
