export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasVirusTotalLink?: boolean;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: "free",
    question: "Is Ryno Music really 100% free with no ads?",
    answer:
      "Yes. Ryno Music has no subscription tiers, no audio or video ads, and no paywalls. It is an independent open-source Android project built for uninterrupted music listening.",
  },
  {
    id: "offline",
    question: "Can I download songs for offline playback?",
    answer:
      "Yes. You can save individual tracks, full albums, and custom playlists directly to your Android phone for offline playback without a Wi-Fi or mobile data connection.",
  },
  {
    id: "listen-together",
    question: "How does Listen Together work?",
    answer:
      "Listen Together lets you host or join a live listening room with friends using a short room code. Playback stays synchronized to the millisecond across every connected device.",
  },
  {
    id: "safe",
    question: "Is Ryno Music safe to install on Android?",
    answer:
      "Yes. Ryno Music is open source, contains zero analytics trackers or ad SDKs, and every official APK release is scanned on VirusTotal with a 0/60+ clean detection score.",
    hasVirusTotalLink: true,
  },
  {
    id: "updates",
    question: "How do I get the latest APK updates?",
    answer:
      "Every Download App button on music.itsalok.in pulls directly from the latest published GitHub Release, so you always get the newest verified APK build.",
  },
];
