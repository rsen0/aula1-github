function detectOs() {
  const { userAgent, maxTouchPoints } = navigator;
  if (/Windows Phone/i.test(userAgent)) return "Windows Phone";
  if (/Android/i.test(userAgent)) return "Android";
  if (/iPad/i.test(userAgent) || (/Macintosh/i.test(userAgent) && maxTouchPoints > 1)) {
    return "iPadOS";
  }
  if (/iPhone|iPod/i.test(userAgent)) return "iOS";
  if (/Windows/i.test(userAgent)) return "Windows";
  if (/CrOS/i.test(userAgent)) return "ChromeOS";
  if (/Macintosh|Mac OS X/i.test(userAgent)) return "macOS";
  if (/Linux/i.test(userAgent)) return "Linux";
  return "Unknown";
}

function detectBrowser(ua: string) {
  const browsers: [string, RegExp][] = [
    ["Edge", /Edg(?:e|A|iOS)?\/([\d.]+)/],
    ["Opera", /(?:OPR|OPiOS)\/([\d.]+)/],
    ["Samsung Internet", /SamsungBrowser\/([\d.]+)/],
    ["Firefox", /(?:Firefox|FxiOS)\/([\d.]+)/],
    ["Chrome", /(?:Chrome|CriOS)\/([\d.]+)/],
    ["Safari", /Version\/([\d.]+).*Safari/],
  ];
  for (const [name, pattern] of browsers) {
    const match = ua.match(pattern);
    if (match) return `${name} ${match[1]}`;
  }
  return "Unknown";
}

function detectDevice(ua: string, os: string) {
  if (os === "iPadOS" || /Tablet|Kindle|Silk\//i.test(ua)) return "Tablet";
  if (/Mobile|iPhone|iPod|Windows Phone/i.test(ua)) return "Mobile";
  if (os === "Android") return "Tablet";
  return os === "Unknown" ? "Unknown" : "Desktop";
}

function detectSystem() {
  const os = detectOs();
  return Object.freeze({
    os,
    browser: detectBrowser(navigator.userAgent),
    device: detectDevice(navigator.userAgent, os),
    language: navigator.language || "Unknown",
    timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
  });
}

declare global {
  interface Window {
    osCheck: ReturnType<typeof detectSystem>;
  }
}

window.osCheck = detectSystem();

export {};
