---
title: "{{ replace .Name "-" " " | title }}"
date: {{ .Date }}
draft: false
type: "landing"

# === TARGETING ===
targetAge: "adult"        # young (18-25), adult (26-45), senior (46+)
targetClass: "middle"     # budget, middle, premium, luxury
targetGender: "all"       # all, male, female
locationType: "urban"     # urban, suburban, rural
vertical: "general"       # tech, health, finance, education, ecommerce, realestate

# === HERO SECTION ===
headline: "Votre Titre Accrocheur"
subheadline: "Une proposition de valeur claire et concise"
ctaText: "Commencer Maintenant"
ctaUrl: "#signup"
secondaryCtaText: ""
secondaryCtaUrl: ""
heroImage: ""
heroVideo: ""

# === VISUAL STYLE ===
colorScheme: "modern"     # modern, classic, bold, minimal, warm, cool, trust, nature
layoutStyle: "hero-center" # hero-center, hero-left, hero-split
fontStyle: "sans"         # sans, serif, mixed

# === SECTIONS ===
showTestimonials: true
showStats: true
showLogos: true
showFeatures: true
featuresCount: 3
showPricing: false
showContactForm: true
showNewsletter: true

# === SEO ===
description: ""
keywords: []
ogImage: ""
---
