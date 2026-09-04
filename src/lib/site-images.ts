import dashboardImg from "@/assets/dashboard-preview.jpg";
import featureImg from "@/assets/feature-visual.jpg";
import heroImg from "@/assets/hero-visual.jpg";

/**
 * Central image slots for the marketing site.
 * To use your own image: drop the file into src/assets and change the import above.
 */
export const siteImages = {
  hero: {
    src: heroImg,
    alt: "Schoolix platform overview with attendance and scheduling panels",
  },
  dashboard: {
    src: dashboardImg,
    alt: "Schoolix admin dashboard showing attendance, fees and student analytics",
  },
  feature: {
    src: featureImg,
    alt: "Schoolix analytics view with attendance, fee collection and performance panels",
  },
};
