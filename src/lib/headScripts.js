// Marketing & analytics tags: GTM-KTHG586H, GTM-P8XLGSBW, GA4 G-T3S5KY1LDM,
// Google Ads AW-18060232196 and Meta Pixel 1508499646996174.
// Their commands are queued immediately; the scripts themselves download after the page has
// shown (first scroll/tap/key press, or 3 s after load), so they don't slow the first paint.
export const trackingScript = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-T3S5KY1LDM');
      gtag('config', 'AW-18060232196');
      dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

      !function(f){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?
      n.callMethod.apply(n,arguments):n.queue.push(arguments)};
      if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];}(window);
      fbq('init', '1508499646996174');
      fbq('track', 'PageView');

      (function () {
        var done = false;
        var urls = [
          'https://www.googletagmanager.com/gtm.js?id=GTM-KTHG586H',
          'https://www.googletagmanager.com/gtm.js?id=GTM-P8XLGSBW',
          'https://www.googletagmanager.com/gtag/js?id=G-T3S5KY1LDM',
          'https://www.googletagmanager.com/gtag/js?id=AW-18060232196',
          'https://connect.facebook.net/en_US/fbevents.js'
        ];
        var events = ['scroll', 'pointerdown', 'touchstart', 'keydown', 'mousemove'];
        function loadTags() {
          if (done) return;
          done = true;
          events.forEach(function (e) { window.removeEventListener(e, loadTags, { passive: true }); });
          urls.forEach(function (src) {
            var t = document.createElement('script');
            t.async = true;
            t.src = src;
            document.head.appendChild(t);
          });
        }
        events.forEach(function (e) { window.addEventListener(e, loadTags, { passive: true, once: true }); });
        window.addEventListener('load', function () { setTimeout(loadTags, 3000); });
      })();

      document.addEventListener("contextmenu", e => e.preventDefault());
`;
