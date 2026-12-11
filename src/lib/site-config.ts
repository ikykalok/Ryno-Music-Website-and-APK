export const SITE_URL = "https://music.itsalok.in";
export const SITE_NAME = "Ryno Music";
export const APP_REPO_OWNER = "ikykalok";
export const APP_REPO_NAME = "Ryno-App";
export const LATEST_VERSION = "Latest";
export const RELEASES_LATEST_URL = `https://github.com/${APP_REPO_OWNER}/${APP_REPO_NAME}/releases`;
export const APP_REPO_URL = `https://github.com/${APP_REPO_OWNER}/${APP_REPO_NAME}`;
export const WEBSITE_REPO_URL = "https://github.com/ikykalok/Ryno-Website";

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
