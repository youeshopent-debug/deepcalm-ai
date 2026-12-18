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
      // Current edition availability mirrors core-guides; update these temporary redirects when translations are published.
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/topic/:slug(insomnia|deep-sleep|sleep-anxiety|nightmare|circadian-rhythm|sleep-hygiene|rem-sleep|napping|stress-relief|panic-attack|social-anxiety|generalized-anxiety|health-anxiety|work-stress|exam-nerves|loss|bereavement|pet-loss|divorce|long-distance|solitude|isolation|friendship|social-skills|belonging|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|break-up|communication|trust|co-dependency|boundaries|parenting|family-conflict|purpose|career-change|quarter-life-crisis|midlife-crisis|cultural-identity|meditation|body-scan|breathwork|gratitude|journaling|anger-management|emotional-regulation|mood-tracking|burnout|resilience|anxiety_depression|stress_management|circadian_rhythm_deep|polyvagal_emotion|neural_meditation)","destination":"/:lang/library/:slug","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/anxiety/workplace-burnout","destination":"/:lang/library/burnout","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/anxiety/student-exam","destination":"/:lang/library/exam-nerves","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/anxiety/public-speaking","destination":"/:lang/library/social-anxiety","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/anxiety/social-anxiety","destination":"/:lang/library/social-anxiety","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/anxiety/health-anxiety","destination":"/:lang/library/health-anxiety","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/anxiety/impostor-syndrome","destination":"/:lang/library/impostor-syndrome","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/science-trust","destination":"/:lang/editorial-policy","permanent":true},
      {"source":"/:lang(zh|en|ms|ja|ko|th|es)/library/sleep-science-guide","destination":"/:lang/library/circadian_rhythm_deep","permanent":true},
      {"source":"/:lang(ja|ko|th|es)/guide/:slug(ai-sleep-science-guide|deep-meditation-beginners-guide|anxiety-relief-science-methods|mindfulness-breathing-complete-guide|tech-improve-sleep-quality)","destination":"/en/guide/:slug","permanent":true},
      {"source":"/ja/library/:slug(pet-loss|divorce|long-distance|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|purpose|career-change|quarter-life-crisis|midlife-crisis|cultural-identity|meditation|body-scan|breathwork|neural_meditation)/print","destination":"/en/library/:slug/print","permanent":false},
      {"source":"/ja/library/:slug(pet-loss|divorce|long-distance|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|purpose|career-change|quarter-life-crisis|midlife-crisis|cultural-identity|meditation|body-scan|breathwork|neural_meditation)","destination":"/en/library/:slug","permanent":false},
      {"source":"/ko/library/:slug(pet-loss|divorce|long-distance|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|purpose|career-change|quarter-life-crisis|midlife-crisis|cultural-identity|meditation|body-scan|breathwork|neural_meditation)/print","destination":"/en/library/:slug/print","permanent":false},
      {"source":"/ko/library/:slug(pet-loss|divorce|long-distance|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|purpose|career-change|quarter-life-crisis|midlife-crisis|cultural-identity|meditation|body-scan|breathwork|neural_meditation)","destination":"/en/library/:slug","permanent":false},
      {"source":"/th/library/:slug(pet-loss|divorce|long-distance|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|meditation|body-scan|breathwork|neural_meditation)/print","destination":"/en/library/:slug/print","permanent":false},
      {"source":"/th/library/:slug(pet-loss|divorce|long-distance|self-esteem|impostor-syndrome|perfectionism|body-image|comparison|self-compassion|meditation|body-scan|breathwork|neural_meditation)","destination":"/en/library/:slug","permanent":false},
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
