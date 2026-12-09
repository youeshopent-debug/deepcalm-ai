/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    // /api/meditation-script is currently a Cloudflare Pages function, not a Vercel route.
    // Check-in commentary and sign-up also live only in Cloudflare Pages Functions.
    NEXT_PUBLIC_CHECKIN_LOCAL_ONLY: process.env.VERCEL === "1" ? "1" : "0",
    NEXT_PUBLIC_MEDITATION_LOCAL_ONLY: process.env.VERCEL === "1" ? "1" : "0",
  },
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: "/:lang(en|ms|th|es)/topic/:slug(career-change|cultural-identity|midlife-crisis|quarter-life-crisis|purpose)", destination: "/:lang/library/:slug", permanent: true },
      { source: "/:lang(zh|en|ms|es)/topic/:slug(divorce|long-distance|pet-loss)", destination: "/:lang/library/:slug", permanent: true },
      { source: "/:lang(en|ms|es)/topic/:slug(breathwork|neural_meditation)", destination: "/:lang/library/:slug", permanent: true },
      { source: "/:lang(ms|es)/topic/:slug(body-scan|meditation)", destination: "/:lang/library/:slug", permanent: true },
      { source: "/:lang(en|ms|es)/topic/:slug(body-image|comparison|impostor-syndrome|perfectionism|self-compassion|self-esteem)", destination: "/:lang/library/:slug", permanent: true },
      { source: "/:lang(zh|en|ms|ja|ko|th|es)/topic/:slug(work-stress|panic-attack|generalized-anxiety|social-anxiety|napping|nightmare|rem-sleep|stress_management|burnout|deep-sleep|sleep-anxiety|stress-relief|boundaries|break-up|co-dependency|communication|family-conflict|parenting|trust|exam-nerves|health-anxiety|anxiety_depression|mood-tracking|resilience|emotional-regulation|anger-management|gratitude|friendship|bereavement|loss|belonging|isolation|social-skills|solitude|circadian-rhythm|circadian_rhythm_deep)", destination: "/:lang/library/:slug", permanent: true },
      {
        source: "/pdfs/:lang(zh|en|ms|ja|ko|th|es)/:slug([a-z0-9_-]+).pdf",
        destination: "/:lang/library/:slug/print",
        permanent: true,
      },
      {
        source: "/:lang(zh|en|ms|ja|ko|th|es)/social",
        destination: "/social",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://pagead2.googlesyndication.com https://*.googlesyndication.com https://*.googleadservices.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://*.googleapis.com https://*.gstatic.com https://*.googlesyndication.com; font-src 'self' data:; connect-src 'self' https://*.google-analytics.com https://analytics.google.com; frame-src https://pagead2.googlesyndication.com https://*.googlesyndication.com; media-src 'self' blob:;",
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
