export const SITE_URL = "https://music.itsalok.in";
export const SITE_NAME = "Ryno Music";
export const LATEST_VERSION = "v.1.4.9";
export const RELEASES_LATEST_URL =
  "https://github.com/ikykalok/Rera-Music-Website-and-APK/releases/latest";
export const GITHUB_REPO_URL =
  "https://github.com/ikykalok/Rera-Music-Website-and-APK";

export const AUTHOR_PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Alok",
  url: `${SITE_URL}/#about`,
  jobTitle: "Independent Android Developer",
  knowsAbout: [
    "Android App Development",
    "Open-Source Software",
    "Mobile Audio Streaming",
    "Offline Music Playback",
  ],
  sameAs: [
    "https://github.com/ikykalok",
    "https://www.instagram.com/ikyk.alok?cnvx=aW5xdm51YTF4Yjh3",
    "https://buymeacoffee.com/ikyk",
  ],
} as const;
