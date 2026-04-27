// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.gcfchealth.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.gcfchealth.com/","title_tag":"Primary Care Lawrenceville Clinic | GCFC Health","meta_description":"Primary Care Lawrenceville, chronic illness care, diabetes and weight loss management, STD testing, vaccinations and more at GCFC Health Clinic."},{"page_url":"https://www.gcfchealth.com/about-us","title_tag":"Family Healthcare Lawrenceville | About GCFC Health","meta_description":"Learn about GCFC Health, a Family Healthcare Lawrenceville clinic providing chronic illness care, diabetes management and holistic primary care services."},{"page_url":"https://www.gcfchealth.com/services","title_tag":"Primary Care & Telehealth Services Lawrenceville | GCFC","meta_description":"Primary Care Lawrenceville, Telehealth Services Lawrenceville, diabetes and weight loss management, vaccinations, STD testing and acute illness care."},{"page_url":"https://www.gcfchealth.com/services-basic","title_tag":"Addiction Medicine Lawrenceville Clinic | GCFC Health","meta_description":"Addiction Medicine Lawrenceville for substance, opioid and alcohol abuse with compassionate, non-judgmental treatment at GCFC Health Clinic."},{"page_url":"https://www.gcfchealth.com/health-plans","title_tag":"Medical Clinic Lawrenceville Insurance Plans | GCFC","meta_description":"Medical Clinic Lawrenceville accepting most insurance plans plus affordable self-pay options at GCFC Health Clinic in Lawrenceville, Georgia."},{"page_url":"https://www.gcfchealth.com/contact","title_tag":"Medical Clinic Lawrenceville Contact | GCFC Health","meta_description":"Contact GCFC Health, a Medical Clinic Lawrenceville providing primary care, chronic illness care, diabetes management and vaccinations for all ages."},{"page_url":"https://www.gcfchealth.com/make-appointment","title_tag":"Primary Care Lawrenceville Appointments | GCFC","meta_description":"Book Primary Care Lawrenceville visits, Telehealth Services and chronic illness care appointments online at GCFC Health Clinic."},{"page_url":"https://www.gcfchealth.com/medical-mission","title_tag":"Family Healthcare Lawrenceville Outreach | GCFC","meta_description":"GCFC Health Family Healthcare Lawrenceville supports local health fairs and international medical mission programs to serve underserved communities."},{"page_url":"https://www.gcfchealth.com/testimonials","title_tag":"Medical Clinic Lawrenceville Reviews | GCFC Health","meta_description":"Read patient testimonials for GCFC Health, a Medical Clinic Lawrenceville trusted for primary care, chronic illness management and compassionate service."}],"keywords":["primary care lawrenceville","diabetes management lawrenceville","telehealth services lawrenceville","addiction medicine lawrenceville","chronic illness care lawrenceville","weight loss management lawrenceville","std testing lawrenceville","medical clinic lawrenceville","family healthcare lawrenceville","vaccination services lawrenceville","drug testing","tb skin test","high blood pressure","high cholesterol","thyroid","anemia","asthma","acute injury","incision and drainage","women's health","men's health","foot detox","allergy"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": "https://www.gcfchealth.com/#medicalclinic",
  "name": "GCFC Health Clinic",
  "url": "https://www.gcfchealth.com/",
  "image": "https://static.wixstatic.com/media/8b87f1_adcf95286e96467a99d5153d85d0e686%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/8b87f1_adcf95286e96467a99d5153d85d0e686%7Emv2.jpg",
  "logo": "https://static.wixstatic.com/media/8b87f1_adcf95286e96467a99d5153d85d0e686%7Emv2.jpg/v1/fill/w_180%2Ch_180%2Clg_1%2Cusm_0.66_1.00_0.01/8b87f1_adcf95286e96467a99d5153d85d0e686%7Emv2.jpg",
  "description": "GCFC Health Clinic in Lawrenceville, GA provides compassionate, holistic, and low-cost healthcare including primary care, addiction medicine, Covid-19 testing, chronic disease management, physicals, vaccinations, and telehealth visits.",
  "telephone": "+1-678-537-6838",
  "email": "gcfchealth@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3545 Cruse Rd., Suite 103",
    "addressLocality": "Lawrenceville",
    "addressRegion": "GA",
    "postalCode": "30044",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 33.945,
    "longitude": -84.0605
  },
  "areaServed": {
    "@type": "City",
    "name": "Lawrenceville"
  },
  "medicalSpecialty": [
    "PrimaryCare",
    "FamilyPractice",
    "InternalMedicine",
    "Cardiovascular",
    "DiabetesCare",
    "InfectiousDisease",
    "Pediatrics",
    "Geriatrics",
    "Emergency",
    "AddictionMedicine"
  ],
  "priceRange": "$$",
  "sameAs": [],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      "opens": "09:00",
      "closes": "17:00"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Saturday",
      "opens": "09:00",
      "closes": "17:00",
      "description": "By appointment only"
    }
  ],
  "makesOffer": [
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTherapy",
        "name": "Primary Care",
        "description": "General first-level healthcare for common and chronic health conditions, including prevention, diagnosis, and management for patients of all ages."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTest",
        "name": "Covid-19 Testing (Rapid Antigen & PCR)",
        "description": "COVID-19 rapid antigen and PCR testing."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTherapy",
        "name": "Addiction Medicine - Substance, Opioid, & Alcohol",
        "description": "Substance, opioid, and alcohol abuse treatment, including medication-assisted treatment with Suboxone and Naltrexone."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTherapy",
        "name": "Chronic Disease Management",
        "description": "Management of chronic diseases such as high blood pressure, diabetes, and obesity."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTherapy",
        "name": "Diabetes Management",
        "description": "Comprehensive diabetes management and support."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTherapy",
        "name": "Blood Pressure Management",
        "description": "Evaluation and treatment of hypertension (high blood pressure)."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTherapy",
        "name": "Natural Weight Loss Management",
        "description": "Support and coaching for natural weight loss and obesity management."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalProcedure",
        "name": "Annual Physicals",
        "description": "Routine annual physical examinations for adults."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalProcedure",
        "name": "Sports/School Physicals",
        "description": "Physical exams for school and sports participation."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalProcedure",
        "name": "Immigration Physicals",
        "description": "Immigration medical exams including physical evaluation and medical history review."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalProcedure",
        "name": "Vaccinations",
        "description": "Immunizations and vaccinations for children and adults."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTest",
        "name": "TB Skin Test",
        "description": "Tuberculosis (TB) skin testing."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "MedicalTest",
        "name": "STD Testing",
        "description": "Screening and testing for sexually transmitted diseases (STDs)."
      }
    },
    {
      "@type": "Offer",
      "itemOffered": {
        "@type": "Telemedicine",
        "name": "Telehealth / Virtual Visits",
        "description": "Telemedicine and virtual visits for established and new patients via video or audio."
      }
    }
  ],
  "founder": {
    "@type": "Person",
    "name": "Naomi Obialor, DNP",
    "jobTitle": "Family Nurse Practitioner"
  },
  "foundingLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3545 Cruse Rd., Suite 103",
      "addressLocality": "Lawrenceville",
      "addressRegion": "GA",
      "postalCode": "30044",
      "addressCountry": "US"
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
