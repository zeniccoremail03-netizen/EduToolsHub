/**
 * EduToolsHub Ad System (Adsterra Integration)
 * Clean, production-ready, asynchronous ad loader.
 * Handles duplicate loading prevention, script errors, and layout safety.
 */

const ADS_CONFIG = {
  smartlink: 'https://www.effectivecpmnetwork.com/qvsmbr3cr?key=1ec0d30a097fd4cca5734e9dec15c96b',
  popunder: 'https://pl30256185.effectivecpmnetwork.com/25/7d/24/257d24bb4845d609cea12eeceeade789.js',
  socialBar: 'https://pl30256183.effectivecpmnetwork.com/10/85/2b/10852ba916fc59ab26049fe0bb8b8507.js',
  banner320_50: {
    key: 'c19760aab33eb8918b595746d1323c64',
    url: 'https://www.highperformanceformat.com/c19760aab33eb8918b595746d1323c64/invoke.js'
  },
  banner300_250: {
    key: '5f88e8ed5666338bccaa62555b2766a9',
    url: 'https://www.highperformanceformat.com/5f88e8ed5666338bccaa62555b2766a9/invoke.js'
  },
  nativeBanner: {
    containerId: 'container-fc3671a3f1e76915032f2f484bfb88f9',
    url: 'https://pl30256182.effectivecpmnetwork.com/fc3671a3f1e76915032f2f484bfb88f9/invoke.js'
  }
};

// Track loaded scripts to prevent duplicates
const loadedScripts = new Set();

/**
 * Loads a remote script asynchronously and returns a promise.
 */
function loadScript(src) {
  if (loadedScripts.has(src)) {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = () => {
      loadedScripts.add(src);
      resolve();
    };
    script.onerror = (err) => {
      console.warn(`Ad block or script load error: ${src}`);
      reject(err);
    };
    document.head.appendChild(script);
  });
}

/**
 * Safely renders a 320x50 Banner ad inside an iframe to prevent global atOptions collision.
 */
function render320x50(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  // Clear previous content and reserve height to prevent CLS
  container.innerHTML = '';
  container.className = 'flex items-center justify-center min-h-[60px] bg-gray-50/50 rounded-lg border border-dashed border-gray-200 overflow-hidden my-4';

  const iframe = document.createElement('iframe');
  iframe.style.width = '320px';
  iframe.style.height = '50px';
  iframe.style.border = 'none';
  iframe.style.overflow = 'hidden';
  iframe.scrolling = 'no';
  
  container.appendChild(iframe);

  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  if (iframeDoc) {
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; }</style>
      </head>
      <body>
        <div id="ad-slot"></div>
        <script>
          window.atOptions = {
            'key' : '${ADS_CONFIG.banner320_50.key}',
            'format' : 'iframe',
            'height' : 50,
            'width' : 320,
            'params' : {}
          };
        </script>
        <script src="${ADS_CONFIG.banner320_50.url}" onerror="console.warn('Ad script blocked')"></script>
      </body>
      </html>
    `);
    iframeDoc.close();
  }
}

/**
 * Safely renders a 300x250 Banner ad inside an iframe to prevent collision.
 */
function render300x250(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';
  container.className = 'flex items-center justify-center min-h-[260px] bg-gray-50/50 rounded-lg border border-dashed border-gray-200 overflow-hidden my-6';

  const iframe = document.createElement('iframe');
  iframe.style.width = '300px';
  iframe.style.height = '250px';
  iframe.style.border = 'none';
  iframe.style.overflow = 'hidden';
  iframe.scrolling = 'no';

  container.appendChild(iframe);

  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  if (iframeDoc) {
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; background: transparent; }</style>
      </head>
      <body>
        <div id="ad-slot"></div>
        <script>
          window.atOptions = {
            'key' : '${ADS_CONFIG.banner300_250.key}',
            'format' : 'iframe',
            'height' : 250,
            'width' : 300,
            'params' : {}
          };
        </script>
        <script src="${ADS_CONFIG.banner300_250.url}" onerror="console.warn('Ad script blocked')"></script>
      </body>
      </html>
    `);
    iframeDoc.close();
  }
}

/**
 * Loads and renders the Native Banner in an isolated iframe.
 * Prevents DOM element ID collision when showing multiple native ads simultaneously.
 */
function renderNativeBanner(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = '';
  container.className = 'w-full min-h-[250px] bg-slate-50/50 rounded-xl border border-dashed border-slate-200 overflow-hidden my-6 p-4 flex flex-col items-center justify-center';

  const iframe = document.createElement('iframe');
  iframe.style.width = '100%';
  iframe.style.height = '230px';
  iframe.style.border = 'none';
  iframe.style.overflow = 'hidden';
  iframe.scrolling = 'no';
  
  container.appendChild(iframe);

  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  if (iframeDoc) {
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { margin: 0; padding: 0; display: flex; flex-direction: column; justify-content: center; align-items: center; background: transparent; }
          #ad-label { font-size: 10px; color: #94a3b8; font-family: monospace; letter-spacing: 0.15em; text-transform: uppercase; margin-bottom: 12px; text-align: center; }
          #container-fc3671a3f1e76915032f2f484bfb88f9 { width: 100%; display: flex; justify-content: center; min-height: 180px; }
        </style>
      </head>
      <body>
        <div id="ad-label">Sponsored Link</div>
        <div id="${ADS_CONFIG.nativeBanner.containerId}"></div>
        <script>
          const script = document.createElement('script');
          script.src = '${ADS_CONFIG.nativeBanner.url}';
          script.async = true;
          script.onerror = function() {
            document.getElementById('${ADS_CONFIG.nativeBanner.containerId}').innerHTML = '<div style="font-size: 11px; color: #94a3b8; font-family: sans-serif; text-align: center; padding: 20px;">Sponsored content is temporarily unavailable.</div>';
          };
          document.body.appendChild(script);
        </script>
      </body>
      </html>
    `);
    iframeDoc.close();
  }
}

/**
 * Initializes global background ads (Popunder and Social Bar).
 */
function initBackgroundAds() {
  // Load Social Bar
  loadScript(ADS_CONFIG.socialBar).catch(() => console.log('Social Bar blocked or failed to load.'));
  
  // Load Popunder
  loadScript(ADS_CONFIG.popunder).catch(() => console.log('Popunder blocked or failed to load.'));
}

/**
 * Handles smartlink navigation. Redirects selected buttons to smartlink safely.
 */
function handleSmartlink(url) {
  if (Math.random() < 0.4) { // 40% chance of smartlink to provide great monetization and fair user experience
    window.open(ADS_CONFIG.smartlink, '_blank');
  }
  if (url) {
    setTimeout(() => {
      window.location.href = url;
    }, 300);
  }
}

// Export functions to window
window.EduToolsAds = {
  render320x50,
  render300x250,
  renderNativeBanner,
  initBackgroundAds,
  handleSmartlink,
  config: ADS_CONFIG
};
