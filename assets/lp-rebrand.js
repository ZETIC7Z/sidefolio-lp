/* ============================================================
   ZETICUZ · Pre-paint Rebrand & Zero-Leak Runtime Guard
   Ensures binary Framer CMS chunks never flash old template
   names, contact details, or external framerusercontent photos.
   ============================================================ */
(function () {
  "use strict";

  var TEXT_REPLACEMENTS = [
    // Identity & Brand
    ["Sidefolio - Personal Site Template for Framer", "Sam Pangilinan (ZETICUZ) — Full-Stack & Rust Engineer"],
    ["Alex Morgan", "Sam Pangilinan"],
    ["hello@alexmorgan.studio", "samxerz12@gmail.com"],
    ["alexmorgan.studio", "zeticuz.xyz"],
    ["Sidefolio", "ZETICUZ"],
    ["Brand & web designer", "Full-Stack & Rust Engineer"],
    ["Available for work", "Available for builds"],
    ["I’m Alex, an independent designer. I help new businesses launch with a clear identity and a site that turns visitors into enquiries, from first sketch to live build.", "I’m Sam Pangilinan (ZETICUZ), an AI-first full-stack engineer from the Philippines. I ship production web platforms, 3D author sites, GovTech systems, and 14 free native Rust creative apps."],
    ["I'm Alex, an independent designer. I help new businesses launch with a clear identity and a site that turns visitors into enquiries, from first sketch to live build.", "I’m Sam Pangilinan (ZETICUZ), an AI-first full-stack engineer from the Philippines. I ship production web platforms, 3D author sites, GovTech systems, and 14 free native Rust creative apps."],
    ["Brands & websites that win clients.", "Systems & apps built from zero."],
    ["Brands & websites", "Systems & apps"],
    ["that win clients.", "built from zero."],
    ["Brands and sites shipped", "Production platforms & apps"],
    ["Years running my own practice", "Years shipping software & media"],
    ["Teams and founders served", "Global & GovTech launches"],
    ["X/twitter", "GitHub"],
    ["LinkedIn", "Portfolio"],

    // Projects (replacing all 6 template work items with Sam's real GitHub repos)
    ["Atelier Nove", "Colin Browning"],
    ["Northbeam", "James Gholson Jr."],
    ["Fieldnote", "El Farm Cafe & POS"],
    ["Halcyon Supply", "Zetica Creative Suite"],
    ["Brightwell", "Barangay Matatag 3D"],
    ["Orbitly", "NEXUS 3.0 Streaming"],
    ["Kestrel Labs", "CLIENT QMS"],
    ["Lumen & Co", "CareerForm PH"],

    // Project descriptions & metrics
    ["A quiet, premium identity for an interior design studio in Milan.", "Native Next.js 16 author platform for WWII memoir A Leopard on My Roof with sticky Framer motion & custom serif cadence."],
    ["A calm, confident identity for a boutique energy consultancy.", "Author & clarinetist website with 3D interactive bookshelf, CMS-driven catalog, blog, and responsive cover slideshow."],
    ["A content-led website for a research app used by product teams.", "Official WebGL showcase site and Cloud Supabase restaurant POS with Kitchen KDS, attendance, and offline PWA support."],
    ["Recent identities and websites, each built around one clear business goal.", "Featured client author platforms, WebGL apps, GovTech systems, and open-source tools."],
    ["Four ways to work together. Clear scope, fixed starting prices, no surprises.", "Core engineering capabilities across full-stack web, 3D motion, GovTech, and native Rust."],
    ["fixed starting prices", "transparent engineering scope"],
    ["A storefront for a home solar installer.", "3D satellite GIS E-Governance portal for Barangay Matatag with OSRM emergency routing."],
    ["home solar installer", "3D satellite GIS portal"],
    ["analytics startup", "multi-source HLS streaming PWA"],
    ["+30% higher fees", "Live · Next.js 16"],
    ["+48% more enquiries", "Live · 3D Bookshelf"],
    ["2.3× demo requests", "Live · WebGL + POS"],
    ["higher fees", "Next.js 16"],
    ["more enquiries", "3D Bookshelf"],
    ["demo requests", "WebGL + POS"],
    ["+30%", "LIVE"],
    ["+48%", "3D"],
    ["2.3×", "PWA"],

    // Services
    ["Brand Design", "Full-Stack Web Apps"],
    ["Website Design", "3D & Framer Sites"],
    ["Web Development", "GovTech & POS Systems"],
    ["Maintenance", "Native Rust & AI Tools"],
    ["A complete identity built from your positioning: what you stand for, who you serve and how you should sound. A system you can use on day one.", "Production Next.js, React 19, TypeScript, and Supabase platforms engineered for speed, clarity, and long-term maintainability."],
    ["Pages planned around what your visitors need to decide, then designed for desktop, tablet and phone, ready to build in Framer.", "High-craft Framer clones, Three.js / WebGL experiences, and motion systems that hit 60fps across desktop and mobile."],
    ["Your design built in Framer, with a CMS you can update yourself, clean structure and the basics of SEO in place.", "Real-time queue monitors, 3D satellite GIS portals, cloud POS terminals, and automated document pipelines."],
    ["A set number of hours each month for whatever your site needs next: new pages, content updates or small redesigns.", "Open-source Rust desktop creative suites (Zetica) and agentic AI workflows built to stay fast and free."],
    ["From $4,000", "Next.js · TS"],
    ["From $5,000", "Three.js · GSAP"],
    ["From $3,500", "Supabase · GIS"],
    ["From $600/mo", "Rust · egui"],

    // Testimonials
    ["Maya Lindqvist", "Dr. Frances Gaik"],
    ["Daniel Okoro", "James Gholson Jr."],
    ["Ethan Brooks", "Colin A. Browning"],
    ["Sofia Marchetti", "El Farm Team"],
    ["Hannah Weiss", "DSWD VII Ops"],
    ["Leo Tanaka", "Zetica Community"],
    ["Founder · ", "Author · "],
    ["CEO · ", "Creator · "],
    ["Marketing Manager · ", "Operations · "],
    ["Design Engineer · ", "Open Source · "],
    ["Alex took a messy brief and turned it into a brand our whole team finally agrees on. Enquiries were up almost fifty percent within three months.", "Sam transformed our entire catalog into an atmospheric digital experience with effortless navigation and rock-solid performance."],
    ["Clear process, honest timelines and a site we can actually edit ourselves. It felt like working with a partner, not a vendor.", "The 3D bookshelf and slideshow brought every title to life. Clean workflow, fast delivery, and total attention to detail."],
    ["Fast, thoughtful and genuinely good at asking the right questions. Our launch page converted from day one.", "From the sticky typography to the mobile layout, every detail of the site feels faithful, crisp, and built to last."],
    ["The new identity gave us the confidence to raise our prices. Clients notice the difference before we say a word.", "Our new site and Cloud POS tied the dining room and kitchen together seamlessly—even on shaky connections."],
    ["We’ve had Alex on maintenance for a year. Small requests are done in a day, and the site keeps getting better.", "The real-time queue workflow and TV monitors eliminated bottlenecks and kept daily operations calm under heavy load."],
    ["The UI kit saved our small team weeks. Clean, well named and easy to extend, exactly how a system should feel.", "Shipping 14 free native Rust creative apps with zero subscriptions is a game-changer for students and indie editors."],

    // Store / Featured Tools
    ["From the store", "More shipped builds"],
    ["Templates, components and kits from my own client work, ready to use.", "Open-source tools, GovTech platforms, and client sites built by ZETICUZ."],
    ["Visit store", "All GitHub repos"],
    ["Agency Starter", "Zetica Hub"],
    ["Studio Folio", "CareerForm PH"],
    ["Motion Blocks", "CLIENT QMS"],
    ["Core UI Kit", "Dekaron Stampede"],
    ["Form Kit", "LifeCoachDoc v2"],
    ["Wireframe Kit", "SWS Skeptrons"],
    ["Template · Studio website", "Rust · 14 Free Apps"],
    ["Template · Portfolio site", "GovTech · CSC PDS"],
    ["Component · Scroll effects", "Queue · TV Broadcast"],
    ["$79", "Free"],
    ["$69", "Free"],
    ["$29", "OSS"],

    // Blog / Notes
    ["From the blog", "Engineering notes"],
    ["Notes on design, pricing and running a one-person studio.", "Write-ups on Rust, Framer motion systems, GovTech, and building from zero."],
    ["Price the outcome, not the hours", "Building Zetica: 14 free native Rust creative apps"],
    ["A brand system you can actually maintain", "Shipping Colin Browning & James Gholson author sites"],
    ["What my first template taught me about selling", "Inside El Farm Cafe: WebGL shaders meets Cloud POS"],
    ["How to write a brief that gets you better design", "Zero-scroll TV monitors & brownout-proof queue sync"],
    ["A homepage that answers three questions", "Cloning Framer sites cleanly with zero hydration flash"],
    ["Saying no without burning bridges", "Interactive 3D satellite GIS for Barangay Matatag"],
    ["Alex ", "Sam "],
    [" Alex", " Sam"],
  ];

  // Map every original Framer image base hash -> local Linkin Park / Sam asset
  var IMG_MAP = {
    // Portrait / Avatar
    "kQLHRhLDEB2dJ1CubTz1V5hE4": "/assets/lp-media/portrait.webp",
    "0qFOHMLBSbNQD1c1t2Vd9zj8XA": "/assets/lp-media/portrait.webp",
    "KYPTa7503YhkHSiE9JGUheiIQ": "/assets/lp-media/portrait.webp",
    "MOaiTF6EB9LIWE1hc566YBSpx0": "/assets/lp-media/portrait.webp",
    "NpK9AEiZJoillZYt01ang9WZW1c": "/assets/lp-media/portrait.webp",
    "OLJUUDZTZClOJxF1bkhcG2O7fPs": "/assets/lp-media/portrait.webp",
    "x08u5viMIRO3nc7Qfo3cp5FTQ": "/assets/lp-media/portrait.webp",
    // Project covers (Work 1-6)
    "4czwmMLeF0gi2B19kAEVK9rTf4s": "/assets/lp-media/colin-browning.jpg",
    "7AMalWMBmTWAo0CnSZmjwhSKac": "/assets/lp-media/james-gholson.jpg",
    "B9pRfdm6urKTj6mnZ28cu7GAo": "/assets/lp-media/el-farm.jpg",
    "7wEAMmS1Qn2qpS5q98wB8frZmh8": "/assets/lp-media/zetica-suite.jpg",
    "sTB9V5v1OsfaDIZT0eIpX2K6o8": "/assets/lp-media/smart-brgy.jpg",
    "Lxi29v0wxv0OBwvNBpuJyGHTLU": "/assets/lp-media/nexus-stream.jpg",
  };

  var FALLBACK_COVERS = [
    "/assets/lp-media/colin-browning.jpg",
    "/assets/lp-media/james-gholson.jpg",
    "/assets/lp-media/el-farm.jpg",
    "/assets/lp-media/zetica-suite.jpg",
    "/assets/lp-media/smart-brgy.jpg",
    "/assets/lp-media/nexus-stream.jpg",
    "/assets/lp-media/client-qms.jpg",
    "/assets/lp-media/careerform.jpg",
    "/assets/lp-media/dekaron.jpg",
    "/assets/lp-media/lifecoach.jpg",
  ];

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  function mapImageUrl(url) {
    if (!url || typeof url !== "string") return url;
    if (url.indexOf("lp-media/") !== -1 || url.indexOf("ytimg.com") !== -1) return url;
    if (url.indexOf("framerusercontent.com/images/") !== -1) {
      var m = url.match(/framerusercontent\.com\/images\/([A-Za-z0-9]+)/);
      if (m) {
        var id = m[1];
        if (IMG_MAP[id]) return IMG_MAP[id];
        return FALLBACK_COVERS[hashStr(id) % FALLBACK_COVERS.length];
      }
    }
    return url;
  }

  function replaceText(s) {
    if (!s || typeof s !== "string") return s;
    var out = s;
    for (var i = 0; i < TEXT_REPLACEMENTS.length; i++) {
      var from = TEXT_REPLACEMENTS[i][0];
      var to = TEXT_REPLACEMENTS[i][1];
      if (out.indexOf(from) !== -1) {
        out = out.split(from).join(to);
      }
    }
    return out;
  }

  var H1_WORD_MAP = {
    "Brands": "Systems",
    "websites": "apps",
    "that": "built",
    "win": "from",
    "clients.": "zero.",
  };

  function patchNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var orig = node.nodeValue;
      var trimmed = orig.trim();
      var inH1 = node.parentElement && node.parentElement.closest && node.parentElement.closest("h1");
      if (inH1 && H1_WORD_MAP[trimmed]) {
        var hnext = orig.replace(trimmed, H1_WORD_MAP[trimmed]);
        if (hnext !== orig) node.nodeValue = hnext;
        return;
      }
      var next = replaceText(orig);
      if (next !== orig) node.nodeValue = next;
      return;
    }
    if (node.nodeType !== 1) return;

    if (node.id === "__framer-badge-container" || node.id === "__framer-editorbar-container") {
      node.remove();
      return;
    }

    if (node.tagName === "IMG") {
      var src = node.getAttribute("src");
      if (src) {
        var mapped = mapImageUrl(src);
        if (mapped !== src) {
          node.setAttribute("src", mapped);
          node.removeAttribute("srcset");
        } else if (src.indexOf("framerusercontent.com/images/") === -1) {
          var ss = node.getAttribute("srcset");
          if (ss && ss.indexOf("framerusercontent.com/images/") !== -1) {
            node.removeAttribute("srcset");
          }
        }
      }
      var alt = node.getAttribute("alt");
      if (alt) {
        var nalt = replaceText(alt);
        if (nalt !== alt) node.setAttribute("alt", nalt);
      }
    }

    if (node.tagName === "A") {
      var href = node.getAttribute("href") || "";
      if (href.indexOf("mailto:") === 0 && href !== "mailto:samxerz12@gmail.com") {
        node.setAttribute("href", "mailto:samxerz12@gmail.com");
      } else if ((href.indexOf("x.com") !== -1 || href.indexOf("twitter.com") !== -1) && href !== "https://github.com/ZETIC7Z") {
        node.setAttribute("href", "https://github.com/ZETIC7Z");
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
      } else if (href.indexOf("linkedin.com") !== -1 && href !== "https://www.zeticuz.xyz/") {
        node.setAttribute("href", "https://www.zeticuz.xyz/");
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
      } else if (href.indexOf("instagram.com") !== -1 && href !== "https://www.instagram.com/zeticuz_") {
        node.setAttribute("href", "https://www.instagram.com/zeticuz_");
        node.setAttribute("target", "_blank");
        node.setAttribute("rel", "noopener noreferrer");
      }
    }

    var children = node.childNodes;
    for (var j = 0; j < children.length; j++) {
      patchNode(children[j]);
    }
  }

  var OBSERVE_OPTS = {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["src", "srcset", "alt", "href"],
  };

  var isPatching = false;

  function withGuard(fn) {
    if (isPatching) return;
    isPatching = true;
    try {
      mo.disconnect();
      fn();
    } finally {
      mo.observe(document.documentElement, OBSERVE_OPTS);
      isPatching = false;
    }
  }

  function runSweep() {
    withGuard(function () {
      if (document.title) {
        var nt = replaceText(document.title);
        if (nt !== document.title) document.title = nt;
      }
      patchNode(document.body || document.documentElement);
    });
  }

  // Observe live hydration / client-side route transitions without self-triggering
  var mo = new MutationObserver(function (mutations) {
    withGuard(function () {
      for (var i = 0; i < mutations.length; i++) {
        var m = mutations[i];
        if (m.type === "characterData") {
          patchNode(m.target);
        } else if (m.type === "attributes") {
          patchNode(m.target);
        } else if (m.addedNodes && m.addedNodes.length) {
          for (var j = 0; j < m.addedNodes.length; j++) {
            patchNode(m.addedNodes[j]);
          }
        }
      }
    });
  });

  mo.observe(document.documentElement, OBSERVE_OPTS);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runSweep, { once: true });
  } else {
    runSweep();
  }
  window.addEventListener("load", runSweep, { once: true });
})();
