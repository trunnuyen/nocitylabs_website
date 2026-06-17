export const apps = [
  {
    id: "smart-qr-barcode-scanner",
    title: "Smart QR Barcode Scanner",
    shortDescription: "A lightning-fast, highly accurate scanner with history tracking and custom QR code generation.",
    description: "Smart QR Barcode Scanner is a fully-featured utility application built in Flutter. It supports fast scanning of all standard barcode and QR code formats, history logging, and custom code generation for multiple data types including URLs, Wi-Fi networks, and contact cards. Designed with a focus on speed and a premium user experience.",
    tag: "Flutter / Dart",
    icon: "📱",
    features: [
      "Lightning-fast scanning engine",
      "Scan history with export options",
      "Generate custom QR codes",
      "Dark mode support"
    ],
    links: {
      playStore: "#",
      appStore: "#"
    },
    screenshots: ["placeholder", "placeholder", "placeholder", "placeholder"]
  },
  {
    id: "upcoming-project",
    title: "Upcoming Project",
    shortDescription: "Working on an exciting new app to be released soon. Stay tuned!",
    description: "This project is currently under development. It will feature state-of-the-art integration and a beautiful, intuitive user interface. Check back later for more details.",
    tag: "Next.js",
    icon: "🚀",
    features: [
      "Real-time synchronization",
      "Beautiful analytics dashboard",
      "Cross-platform support"
    ],
    links: {},
    screenshots: []
  }
];

export function getAppById(id: string) {
  return apps.find((app) => app.id === id);
}
