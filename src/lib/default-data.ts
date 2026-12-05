import { env } from "./env";
import type { ISiteSettings } from "@/models/SiteSettings";
import type { IProgram } from "@/models/Program";
import type { IGalleryItem } from "@/models/GalleryItem";
import type {
  IVideoStory,
  ITeamMember,
  ITestimonial,
} from "@/models/Community";

export function getDefaultSiteSettings(): ISiteSettings {
  return {
    key: "default",
    siteName: env.siteName,
    siteTagline: env.siteTagline,
    establishedYear: env.establishedYear,
    helpline1: env.helpline1,
    helpline2: env.helpline2,
    helplineCardTitle: "24/7 Rescue Helpline",
    helplineCardDescription:
      "Spot someone in distress, homeless, or mentally unwell? Call our mobile rescue team immediately.",
    helplineRegionLabel: "Gujarat",
    whatsappNumber: env.whatsappNumber,
    instagramHandle: env.instagramHandle,
    instagramUrl: env.instagramUrl,
    instagramPostsCount: "740+",
    instagramFollowersCount: "11.4K+",
    instagramBio:
      "“Work from humanity … Help for mentally disturbed & homeless person.”",
    linktreeUrl: env.linktreeUrl,
    address: env.address,
    footerDescription:
      "Dedicated to rescuing, sheltering, and rehabilitating homeless and mentally distressed individuals across Gujarat with dignity and selfless seva.",
    footer80GBadge: "80G Tax Exemption Certified",
    footerRightTagline: "Rooted in Seva & Compassion",
    upiId: env.upiId,
    upiPayeeName: env.upiPayeeName,
    upiQrImageUrl: env.upiQrImageUrl,
    upiQrImagePublicId: "",
    bankAccountName: env.bankAccountName,
    bankAccountNumber: env.bankAccountNumber,
    bankIfsc: env.bankIfsc,
    bankBranch: env.bankBranch,
    trustRegNo: env.trustRegNo,
    trust80GNo: env.trust80GNo,
    trust12ANo: env.trust12ANo,
    trustPan: env.trustPan,
    directProgramSpendPercent: 94,
    auditFiscalYear: "FY 2024–25",
    homeContent: {
      heroBadge: `Somnath & Mehsana, Gujarat • Est. ${env.establishedYear}`,
      heroTitle: "Humanity Has No Boundaries",
      heroSubtitle:
        "A helping hand, a caring heart, and a new beginning for those who need it most.",
      heroImageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuB1ySoC13AD_KozD0tK0lvLAdnnGcyepJjY5rYFhRY4fN_afd0riTZRDtndn0kdCtC1elyeCXGPolL-gD2E04hCm3oFcoo5_365iL2Ibx9MPKtI6L_ggzO3JTkIlQu5tgVozJtSKwxrb4od5rdnxNOzaY9E3PG4sDLIRRCPxnAUgoTOhIYmuF6wQAjyFKZNX7auORTdD-CZrJ2XvQYJKhm8CN84e0d4IFyiYEU7gX4",
      heroPrimaryCta: "Donate Now",
      heroSecondaryCta: "Our Work",
      aboutSectionLabel: "01 / About Our Ashram",
      aboutTitle: "A Sanctuary of Dignity for the Forgotten",
      aboutParagraph1:
        "Rooted in the Gujarati ethos of selfless seva, Niradhar No Aadhar rescues, shelters, and rehabilitates homeless elders and mentally distressed individuals found wandering on the streets across Gujarat.",
      aboutParagraph2:
        "From our campuses in Somnath and Mehsana, we provide not just a roof and warm meals, but psychiatric care, personal hygiene, emotional warmth, and tireless efforts to reunite lost souls with their families.",
      aboutImageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBdGp77AXOZgWxjOab-SwP6VJddAeL6hvIyd8DbN9ePeDHypjEdFftLfyVqn-kjT_QB5B6LNFqzbmhdHOIFMHfKveqyUbwtagNmIN6EvlR9_9dnUUTE_7TRp-dLcPClOOotcyyFDa2vF4vyOScZJ9upRCMIP-zxgdBg5bmkMpfx6jRgQnz4zd5a_TYfslgg0IeF9_pm2-TFjLdJHHbXp3yhcovfiTzq_PpTHq3TxVs",
      gujaratiQuote: "“જેનું કોઈ નથી, તેનું આશ્રમ છે”",
      gujaratiQuoteTranslation:
        "Those who have no one in this world, have the Ashram as their home.",
      aboutStat1Value: "80G",
      aboutStat1Label: "Tax-Exempt Certified",
      aboutStat2Value: "24/7",
      aboutStat2Label: "Active Rescue Team",
      aboutReadMoreLabel: "Read More",
      missionSectionLabel: "02 / Our Mission",
      missionSectionTitle: "Four Pillars of Compassionate Care",
      missionSectionSubtitle:
        "Every individual rescued receives holistic, round-the-clock care tailored to restore their dignity.",
      missionPillars: [
        {
          icon: "elderly",
          colorVariant: "primary",
          title: "Homeless & Elders Care",
          description:
            "Safe, clean residential shelter with dedicated beds, warm bedding, and respectful elder care.",
        },
        {
          icon: "psychology",
          colorVariant: "tertiary",
          title: "Mentally Distressed Souls",
          description:
            "Specialized psychiatric consultations, regular medication, and patient counseling for recovery.",
        },
        {
          icon: "restaurant",
          colorVariant: "secondary",
          title: "Daily Annakshetra & Clothes",
          description:
            "Freshly cooked, nutritious Gujarati meals three times a day alongside clean seasonal clothing.",
        },
        {
          icon: "diversity_3",
          colorVariant: "primary",
          title: "Reunions & Rehabilitation",
          description:
            "Tracing families across India through police coordination and social networks to reunite loved ones.",
        },
      ],
      programsSectionLabel: "03 / Our Programs",
      programsSectionTitle: "Active Seva Initiatives",
      programsViewAllLabel: "View All Programs",
      impactStats: [
        {
          target: 1850,
          suffix: "+",
          label: "Elders Sheltered",
          sublabel: "Rescued & cared for with dignity",
        },
        {
          target: 4.2,
          decimals: 1,
          suffix: "L+",
          label: "Nutritious Meals",
          sublabel: "Served fresh at our Annakshetra",
        },
        {
          target: 620,
          suffix: "+",
          label: "Family Reunions",
          sublabel: "Lost souls reunited with loved ones",
        },
        {
          target: 12,
          suffix: "+",
          label: "Years of Seva",
          sublabel: "Unwavering service across Gujarat",
        },
      ],
      gallerySectionLabel: "04 / Moments of Seva",
      gallerySectionTitle: "Life at the Ashram",
      donationCtaBadge: "80G Tax Exempt • Razorpay & UPI QR",
      donationCtaTitle: "Your Small Contribution Can Change Someone’s Life",
      donationQuickTiers: [
        {
          amount: 501,
          impactText:
            "₹501 provides warm meals and clean clothing for 2 rescued elders.",
        },
        {
          amount: 1001,
          impactText:
            "₹1,001 provides nutritious meals and essential medical care for 5 rescued elders for a full day.",
        },
        {
          amount: 2501,
          impactText:
            "₹2,501 sponsors a full-day Annakshetra meal service and rescue fuel for our mobile unit.",
        },
      ],
      testimonialsSectionLabel: "05 / Voices of Trust",
      testimonialsSectionTitle: "Stories from Our Community",
    },
    aboutContent: {
      heroBadge: "Somnath & Mehsana, Gujarat",
      heroTitle: "Compassion in Action: Our Journey of Seva",
      heroSubtitle:
        "Born from the sacred soil of Somnath and nurtured across the heartland of Mehsana, Niradhar No Aadhar stands as a sanctuary of dignity for Gujarat’s forgotten elders, homeless individuals, and mentally distressed souls.",
      heroImageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCFGXeAdgcSkioJPvUNwb0k4uZfCDh18UwQS7r3CHTJ-CmBIqyGkVDAdGUQ5fvPi7YrThMqwsSlPjc93Sykoj_YkN0-75CjrDqyAAGHZvr4C7x7eb0mLJWnld3KIr_bluBmAXpwxIystHRcO5tzJPPO7rCNkDgQV7VVdPz4wIl0SuWnivnqH4bDu_RJBYXNt4Xhd-o9iZlksjncTBUEISnFNR26GmbYEOdrgoLEJR0",
      heroCardLabel: "Rooted in Gujarat",
      heroCardTitle: "A Home Without Walls",
      heroPrimaryCta: "Read Our Story",
      heroSecondaryCta: "Explore Our Seva",
      heroStats: [
        { value: "12+ Yrs", label: "Of Unbroken Seva" },
        { value: "2,400+", label: "Lives Sheltered" },
        { value: "24/7", label: "Rescue Helpline" },
      ],
      storySectionLabel: "01 / Our Story",
      storyTitle: "From a Single Meal to a Statewide Sanctuary",
      storyDescription:
        "What began as a quiet evening ritual of distributing warm rotis near Somnath railway station has grown into a structured, compassionate network of shelter, psychiatric care, and family reunification across Gujarat.",
      storyImageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAdX153xr5k17J9PmTjaDkfb-HYSFpc2TOEiOLq615TNoT6WkDi3o7K-X3r883l_iZAFaPNZpE6A4UFHOh_Zfp2Ny4_ET43W7sKU_5iEDGf-1VcDx7DgxKBbcfn_lkB1FYDeaapfxM4Pqcavz-b4k-b6vlUwMYJbQxKuJIRxIRkY7mw05YfjiyHFruyD8oIlNdSGzI6z2odF4EKeSiErc5wj72SdXfALBTrOcz8dSU",
      campusMapTitle: "Somnath & Mehsana Campuses",
      campusMapRegion: "Gujarat, India",
      campusMapImageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ4X2Ohtysk8156Sbawm10K6g9uvAZfqnEFolwgCCuy1b7kbLrSitY7wKB4TYqaX1avqb9jVNb0NJQxSfT2k76inPtU3xZgzKUL6iQg0gc91plEFtacTSb93ZAhNtB7bRXZo4W3ZNMxB8L4krlzA4a4R4_LVBi8nXhy8rXiowW6t6Y-BXQsJYCREk4qRHL4YJ1Tkm4uGZ9YgLfvbGmCl286hEbzjLZb6Ob1BzvblU",
      milestones: [
        {
          year: "2012",
          badge: "Milestone 01",
          title: "Humble Spark",
          description:
            "Founded in Somnath with a small group of volunteers offering daily meals, clean clothing, and first-aid to destitute elders and wanderers outside temple corridors and transit hubs.",
          colorVariant: "primary",
        },
        {
          year: "2016",
          badge: "Milestone 02",
          title: "Dedicated Shelter",
          description:
            "Established our first permanent residential ashram campus in Mehsana with 40 beds, dedicated nursing quarters, and structured mental health rehabilitation support.",
          colorVariant: "secondary",
        },
        {
          year: "2020",
          badge: "Milestone 03",
          title: "Pandemic Relief",
          description:
            "Mobilized emergency mobile kitchens and 24/7 rescue ambulances during lockdowns, delivering over 150,000 cooked meals and sheltering displaced migrant elders.",
          colorVariant: "tertiary",
        },
        {
          year: "Now",
          badge: "Milestone 04",
          title: "Present Day Statewide Network",
          description:
            "Operating full-capacity campuses in Somnath and Mehsana with visiting physicians, psychiatric counselors, and a rapid-response rescue network serving all districts of Gujarat.",
          highlight: true,
        },
      ],
      purposeSectionLabel: "02 / Purpose & Direction",
      purposeSectionTitle: "Guided by Dignity, Driven by Seva",
      missionTitle: "Our Mission",
      missionDescription:
        "To rescue, shelter, nourish, and medically rehabilitate homeless elders and mentally distressed individuals across Gujarat—restoring their lost identity, health, and human dignity through unconditional seva.",
      missionBullet: "Immediate Rescue & Holistic Care",
      visionTitle: "Our Vision",
      visionDescription:
        "A compassionate Gujarat where no elder spends their twilight years abandoned on the streets, and every mentally challenged soul receives timely medical care, warm shelter, and a loving community.",
      visionBullet: "Zero Abandoned Souls on Gujarat Streets",
      valuesSectionLabel: "03 / Ethical Foundation",
      valuesSectionTitle: "Five Pillars of Our Ashram",
      valuesSectionSubtitle:
        "Every meal served and every life rescued is anchored in timeless Gujarati and humanitarian values.",
      coreValues: [
        {
          gujaratiTerm: "Manavta",
          title: "Humanity",
          description:
            "Recognizing the sacred spark in every individual regardless of their past or condition.",
          icon: "diversity_1",
          colorVariant: "primary",
        },
        {
          gujaratiTerm: "Daya",
          title: "Compassion",
          description:
            "Responding to suffering with gentle patience, warm nourishment, and emotional presence.",
          icon: "volunteer_activism",
          colorVariant: "secondary",
        },
        {
          gujaratiTerm: "Samanata",
          title: "Equality",
          description:
            "Serving every resident without distinction of caste, creed, language, or background.",
          icon: "balance",
          colorVariant: "tertiary",
        },
        {
          gujaratiTerm: "Aadar",
          title: "Respect",
          description:
            "Honoring our elders’ life stories and preserving their personal dignity in daily care.",
          icon: "handshake",
          colorVariant: "primary",
        },
        {
          gujaratiTerm: "Nishkam Seva",
          title: "Selfless Service",
          description:
            "Serving without expectation of reward, guided purely by duty and love for humanity.",
          icon: "spa",
          colorVariant: "secondary",
        },
      ],
      teamSectionLabel: "04 / Dedicated Hands",
      teamSectionTitle: "Leadership & Care Team",
      teamSectionSubtitle:
        "Our ashram is sustained by full-time caregivers, medical specialists, and rescue coordinators who treat every resident as family.",
      governanceSectionLabel: "05 / Transparency & Compliance",
      governanceSectionTitle: "Legal Governance & Verified Trust",
      governanceDescription:
        "Every rupee donated is audited and directed toward resident shelter, nutrition, and medical care.",
      governanceBadges: [
        {
          icon: "verified",
          title: "80G & 12A Certified",
          subtitle: env.trust80GNo || "Tax-Exempt Donations",
        },
        {
          icon: "account_balance",
          title: "NITI Aayog Darpan",
          subtitle: env.trustRegNo || "Registered NGO Partner",
        },
        {
          icon: "corporate_fare",
          title: "CSR-1 Compliant",
          subtitle: "MCA Approved Entity",
        },
        {
          icon: "fact_check",
          title: "Audited Statements",
          subtitle: "FY 2024–25",
        },
      ],
      bottomCtaLabel: "Join Our Seva",
      bottomCtaTitle: "Help Us Keep the Doors of Hope Open",
      bottomCtaDescription:
        "Your contribution directly funds warm meals, life-saving medicines, and safe shelter for Gujarat’s most vulnerable elders.",
      bottomCtaPrimaryText: "Support Our Mission",
      bottomCtaSecondaryText: "Volunteer With Us",
    },
    programsContent: {
      heroBadge: "Gujarat's Sanctuary of Selfless Seva",
      heroTitle: "Our Humanitarian Programs & Seva",
      heroSubtitle:
        "Every initiative at Niradhar No Aadhar is rooted in unconditional dignity—transforming streets of despair into sanctuaries of nourishment, healing, and lifelong care.",
      trustBannerBadge: "Audited & Accountable Seva",
      trustBannerTitle: "100% Transparent Impact & 24/7 Rescue Helpline",
      trustBannerDescription:
        "Every rupee contributed to Niradhar No Aadhar is audited annually and directed toward resident nutrition, shelter, and emergency street rescues across Gujarat.",
      trustPills: [
        "80G Tax Exemption",
        "FCRA Compliant",
        "ISO Certified Trust",
      ],
    },
    galleryContent: {
      heroBadge: "Visual Chronicle of Seva",
      heroTitle: "Witness the Impact of Your Kindness",
      heroSubtitle:
        "Every photograph and story documented here is a living testament to dignity restored. From late-night street rescues across Gujarat to sacred Somnath temple darshans and joyful family reunions, explore how your compassion transforms lives.",
      fieldSectionLabel: "01 / Field Documentation",
      fieldSectionTitle: "Our Work in Action",
      videoSectionLabel: "02 / Moving Stories",
      videoSectionTitle: "Video Stories from the Field",
      videoWatchAllLabel: "Watch All Videos",
      ctaBadge: "Daily Transparency",
      ctaTitle: "Follow Our Daily Rescues & Seva on Instagram",
      ctaDescription:
        "Join 11.4K+ compassionate supporters who witness every rescue, meal distribution, and family reunion in real time.",
      ctaButtonText: `Visit @${env.instagramHandle}`,
    },
    donateContent: {
      heroBadge: "Selfless Seva • Gujarat, India",
      heroTitle: "Be the Reason Someone Smiles Today",
      heroSubtitle:
        "Every contribution directly provides warm meals, medical care, safe shelter, and dignified rehabilitation for homeless and mentally distressed individuals at Niradhar No Aadhar.",
      heroImageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC0IyfdEPcVIo_ISpL3lioHhxKu_bUh6DcTOqEafsEdcoyLIGZ-gtzrtwuzYuXKK_HUjXtTsLz4YZCOh8Tt6HC7QayPDe8_aZOiBgeIjeXezUuWB67jsGBdoE__7lnJLb5x9rENF8DMPgWjwFJBfQKRluH6J8V0Yhbz0YK3L05wwZRh10MOp-hJSZpLKa0l25ZY7DS3OaYXt9_5BSU-b_bVHsMquCb-9_EZmMBv_Sg",
      heroImpactLabel: "Daily Seva Impact",
      heroImpactValue: "450+ Lives Sheltered",
      heroTrustBadges: [
        { icon: "verified", label: "80G Tax Exempted" },
        { icon: "account_balance", label: "Direct Trust Account" },
        { icon: "description", label: "Instant 80G Receipt" },
      ],
      amountSectionTitle: "Select Donation Amount",
      amountSectionSubtitle: "Choose a preset seva amount or enter your own",
      amountPresets: [
        { amount: 101, label: "2 Meals" },
        { amount: 501, label: "10 Meals", popular: true },
        { amount: 1001, label: "Medical Kit" },
        { amount: 2501, label: "1 Month Care" },
      ],
      purposeSectionTitle: "Choose Donation Purpose",
      purposeSectionSubtitle:
        "Direct your seva to the cause closest to your heart",
      purposes: [
        { name: "General Ashram Support", icon: "temple_hindu" },
        { name: "Food Distribution", icon: "restaurant" },
        { name: "Shelter & Care", icon: "home_health" },
        { name: "Medical Assistance", icon: "medical_services" },
        { name: "Rescue & Rehab", icon: "support" },
        { name: "Dignified Final Rites", icon: "local_florist" },
      ],
      donorSectionTitle: "Donor Details for 80G Receipt",
      donorSectionSubtitle:
        "Receive your instant 80G tax-exemption receipt & record",
      razorpayTitle: "Pay Securely with Razorpay",
      qrSectionTitle: "Scan & Donate via UPI",
      qrSectionSubtitle: "Scan QR with any UPI app to donate",
      bankSectionTitle: "NEFT / RTGS Bank Transfer",
      auditSectionLabel: "Transparency & Accountability",
      auditSectionTitle: "Government Certified & Audited Trust",
      auditSectionDescription:
        "Registered under the Bombay Public Trusts Act, 1950. Every rupee is audited annually and directed toward resident welfare.",
      auditCards: [
        {
          icon: "verified",
          title: "80G Tax Exempt",
          description:
            "50% income tax deduction under Section 80G of the Income Tax Act.",
        },
        {
          icon: "gavel",
          title: "12A Registered",
          description:
            "Recognized non-profit charitable trust operating across Gujarat.",
        },
        {
          icon: "fact_check",
          title: "Annual Audits",
          description:
            "Independent chartered accountant audits published every fiscal year.",
        },
        {
          icon: "shield",
          title: "Zero Middlemen",
          description:
            "100% of online & UPI donations go directly to the Ashram Trust account.",
        },
      ],
    },
    termsContent: {
      badge: "Legal & Governance",
      title: "Terms & Conditions",
      lastUpdated: "December 2026",
      intro:
        "Welcome to Niradhar No Aadhar. By accessing our website, submitting a rescue request, volunteering, or making a charitable contribution, you agree to the following terms designed to uphold transparency and protect the dignity of every resident we serve.",
      sections: [
        {
          heading: "1. Charitable Donations & Utilization",
          body: "All voluntary contributions received via Razorpay, UPI QR, or bank transfer go directly to Niradhar No Aadhar Manav Seva Trust to fund daily meals (Annakshetra), residential elder care, medical treatment, psychiatric rehabilitation, street rescue operations, and dignified final rites across Gujarat.",
        },
        {
          heading: "2. 80G Tax Exemption & Receipts",
          body: "Donations are eligible for tax deduction under Section 80G of the Income Tax Act, 1961 (subject to applicable statutory limits). Donors must provide accurate Full Name, Email, WhatsApp number, and PAN details where applicable so an official 80G receipt can be issued.",
        },
        {
          heading: "3. Refund & Cancellation Policy",
          body: "Because charitable contributions are immediately allocated to active humanitarian programs and essential resident care, donations once processed are generally non-refundable. However, if a duplicate payment or erroneous amount was debited due to a technical error, please contact our helpline within 7 days with your payment reference ID for review.",
        },
        {
          heading: "4. 24/7 Rescue Helpline & Volunteer Conduct",
          body: "Our rescue desk responds to distressed, homeless, or mentally unwell individuals in accordance with local law, medical safety, and police coordination where required. Volunteers and visitors must treat all residents with utmost respect and refrain from unauthorized photography or sharing of sensitive resident details.",
        },
        {
          heading: "5. Intellectual Property & Content",
          body: "All stories, photographs, videos, and branding displayed on this website belong to Niradhar No Aadhar and are shared strictly for humanitarian awareness and transparency. Commercial reproduction without prior written consent is prohibited.",
        },
        {
          heading: "6. Governing Law & Jurisdiction",
          body: "These terms are governed by the laws of India and the Bombay Public Trusts Act, 1950 as applicable in Gujarat. Any disputes shall be subject to the exclusive jurisdiction of courts in Gir Somnath / Mehsana, Gujarat.",
        },
      ],
    },
    privacyContent: {
      badge: "Donor & Visitor Trust",
      title: "Privacy Policy",
      lastUpdated: "December 2026",
      intro:
        "Niradhar No Aadhar respects the privacy of every donor, volunteer, and supporter. This Privacy Policy explains what information we collect when you use our website or support our seva, how we safeguard it, and your rights regarding your personal information.",
      sections: [
        {
          heading: "1. Information We Collect",
          body: "When you make a donation, submit a UPI/bank reference, volunteer, or report someone in need of rescue, we collect only the details you voluntarily provide—such as your full name, phone/WhatsApp number, email address, PAN number (optional, for 80G tax receipts), blessing note, and location details for rescue coordination.",
        },
        {
          heading: "2. How We Use Your Information",
          body: "Your information is used strictly to process and verify donations, issue official 80G tax-exemption receipts, respond to emergency rescue or volunteer inquiries, maintain statutory trust audit records, and share ashram impact updates when requested.",
        },
        {
          heading: "3. Payment Security",
          body: "All online card, netbanking, wallet, and UPI checkout transactions are processed securely through PCI-DSS compliant payment gateways (Razorpay) or your chosen UPI app. We never store your debit/credit card numbers, CVV, bank passwords, or UPI PINs on our servers.",
        },
        {
          heading: "4. Zero Sale or Sharing of Donor Data",
          body: "We never sell, rent, or trade donor or supporter contact details with third parties or external marketers. Information is disclosed only where legally mandated by Indian tax authorities, statutory auditors, or law enforcement during rescue/reunification coordination.",
        },
        {
          heading: "5. Resident Dignity & Media Consent",
          body: "Rescue photographs, family reunion stories, and field videos published on our website and social channels are curated with compassion and dignity to build public transparency and help reunite missing persons with their families.",
        },
        {
          heading: "6. Data Corrections & Contact",
          body: "To update your contact details, request a copy or correction of your 80G receipt, or ask any privacy question, please contact our ashram office via our helpline numbers listed in the footer.",
        },
      ],
    },
  };
}

export function getDefaultPrograms(): IProgram[] {
  return [
    {
      title: "Maa Annapurna Annakshetra",
      slug: "maa-annapurna-annakshetra",
      category: "food",
      badge: "Daily Nutrition",
      tag: "Food Seva",
      description:
        "Ensuring no resident or wandering soul goes to sleep hungry. Over 1,000+ fresh, hygienic meals prepared and served daily with love.",
      suggestedAmount: 101,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuArDzWA3UmM_WTPpVCxtwCicpsBPFO4x45Bhe2ihjeb2b5YgByTOiSnMXaOR3o2E6PxQz2suw0exGE2vKO5-4LTr0UgmmlI4EBTq7RmbrNlonxBA0vaW3Y48TERdKOkmw5kDmIzgZdhvJlRSyqxfJHFvkKgGd3JGVzkLsVwiqtF9Qtcgys4HTCirbDbou2Cqrn4cNvUgZEVJo_9fympCHc2YaLI060Hehg1dAdD63I",
      homeActionLabel: "Support Meals",
      isFeaturedOnHome: true,
      order: 1,
      isActive: true,
    },
    {
      title: "Vrudhdh Aadhar Sansthan",
      slug: "vrudhdh-aadhar-sansthan",
      category: "shelter",
      badge: "Shelter & Medical",
      tag: "Shelter Seva",
      description:
        "Full-time residential sanctuary in Somnath & Mehsana offering medical checkups, grooming, and compassionate companionship.",
      suggestedAmount: 1001,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDz930qvepV1qgJq7wWlFJmLiT8rIF9Or0qiOVI-19tBAeFFBNwWtzNfWqEWOn0UQ4sOo74A0CdvAzrD94MImFl7nRm8wODdFJrVk0sxp0q2fpxeI_c7OTdg9r_FII9vvzx6edusc2UOwi_JSPW_mX-glczRjqIqNH9Kw_w3_0y78a1e-wAwOMGZmFxa3oVASK1p4Sour5nE5FuhhrXR3B0eDw6ZE-BLv6Ls9swKe8",
      homeActionLabel: "Explore Sanctuary",
      isFeaturedOnHome: true,
      order: 2,
      isActive: true,
    },
    {
      title: "Statewide Rescue Mobile Unit",
      slug: "statewide-rescue-mobile-unit",
      category: "rescue",
      badge: "24/7 Emergency",
      tag: "Rescue Seva",
      description:
        "Rapid-response ambulance and volunteer squad responding to helpline calls across Gujarat to bring distressed individuals to safety.",
      suggestedAmount: 2501,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBsKcxMeBfBWJwFUO_xUfnHMoP660Akr8aBgH4cCm2SUyqVwbMO3u05H9xaVPQzyjddVYSV2nBcJS0S8mRingE4ZKQ0QuxdsUGJyNdsnnwf6yf4Up9-XrbksNgZTwwqAO96RCixkMkX5cAyd0OKwgaz86Gi1pfsFNC4tTICxJc3cicj4E2ncLuLUt46JyuapDRUfnoo7pzbH3RMt3qAg00awAzjk_bA_irbWIWUIyY",
      homeActionLabel: "View Rescue Unit",
      isFeaturedOnHome: true,
      order: 3,
      isActive: true,
    },
    {
      title: "Food Distribution Program",
      slug: "food-distribution-program",
      category: "food",
      badge: "1,200+ Meals Daily",
      tag: "Food Seva",
      description:
        "Nutritious, freshly cooked Annakshetra meals served twice daily to ashram residents, destitute elders, and street-dwelling individuals across Somnath and Mehsana.",
      suggestedAmount: 101,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuD-0RpwAgSlEW2wm8hTi2-bociIW8KrjuFSi7Lg1vGb042FyXxWYzyBYrddTKhj3goVvyumQLopDXWA-Lt7Qgg7Q7RAgq0T2u-dY48LPYAlkcQ7GRWbg2uiKBeNQ4iWzI9WloOfoL1te3qeHhmiiLNLy2JSgPABztel_GSlYjCSF1wVBKeu4qS2Qi0iLzW2LfbpmMzJvuXt93YRFIAz28uaL_4DyBDBBVXFbaT5lFA",
      homeActionLabel: "Support This Program",
      isFeaturedOnHome: false,
      order: 4,
      isActive: true,
    },
    {
      title: "Shelter & Lifelong Elder Care",
      slug: "shelter-lifelong-elder-care",
      category: "shelter",
      badge: "180+ Resident Elders",
      tag: "Shelter Seva",
      description:
        "Safe, hygienic dormitories, clean bedding, and round-the-clock attendant care for abandoned senior citizens who have no family to turn to.",
      suggestedAmount: 1001,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuA3S4B1jue5774IBv1bm7Nr56VW9jZXjpW94Jrr6UkFavE8fgBeTlcw_ZQCcWc-tRKCna7tD6CjH-5-_BLu0AuIJJcmxstwCDogllR5TiftrSOOgCO6hEo69EGZn-U-RVbdoatXnONhqptNVmuIHW2t-8LXaIaAJh4yCj9jLsuE6HIHYP4SZZR1v-z_C-iHZmRC3FUJWQRPfnylXfcoxeoOMC8uyi_FlewlfZ5ujas",
      homeActionLabel: "Support This Program",
      isFeaturedOnHome: false,
      order: 5,
      isActive: true,
    },
    {
      title: "Rescue & Mental Health Rehabilitation",
      slug: "rescue-mental-health-rehab",
      category: "rescue",
      badge: "620+ Rehabilitated & Reunited",
      tag: "Rescue Seva",
      description:
        "24/7 street rescue operations, psychiatric counseling, grooming, and dedicated family-tracing efforts to reunite lost individuals with their loved ones.",
      suggestedAmount: 2501,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDg9McCk9pVd6AdVGxe7r0Bj9lCXGhtXS3ay0FmIwcNGevXKl-YZx9MSrI016qsHigw804Ez8dC4MA65G2_aVPlwunGxz2u_c8xVMnLvN7XtqTd9IxEPdKf8Q-uxULpkMH1KusvX4H6SWEtPwMDVeop_JnX_utopBDmaIrSK8FtB4aob1ABIW5XQEsZDl9DJCFkOOxOfQAoh_tglYyX1J8uZl7gg8eRH8HavYgFYPM",
      homeActionLabel: "Support This Program",
      isFeaturedOnHome: false,
      order: 6,
      isActive: true,
    },
    {
      title: "Free Medical & Palliative Assistance",
      slug: "free-medical-palliative-assistance",
      category: "medical",
      badge: "45+ Daily Medical Visits",
      tag: "Medical Seva",
      description:
        "On-site infirmary, essential medicines, wound dressing, physiotherapy, and palliative comfort for bedridden and chronically ill residents.",
      suggestedAmount: 501,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDD_By-P8C210MzKd58L8w9WWXjtb6V9LTUgv-o-GmQp9GAwRb2ixN6YzBbW38BGmREloxbrHLfmEiH_DYmUggNjQKVetT6Lcz7ko0FFaCl1ddgX5iIIfNE49ZuHrsM8XPGYzfJfY_Bq-D2r2QDdc-_Ww-jE8yi1r9CBznZkSGF2hbbK5utYclnCUxn4twGLofxH-2cEtnKBqw2aQn3Xecox2Gadw4ExZQXcrAaoLw",
      homeActionLabel: "Support This Program",
      isFeaturedOnHome: false,
      order: 7,
      isActive: true,
    },
    {
      title: "Clothing & Seasonal Essentials",
      slug: "clothing-seasonal-essentials",
      category: "essentials",
      badge: "15,000+ Kits Distributed",
      tag: "Essentials Seva",
      description:
        "Fresh cotton garments, winter blankets, footwear, and personal hygiene kits distributed year-round to protect vulnerable individuals from harsh weather.",
      suggestedAmount: 750,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDyzW1oXOeqzkPFaGOY1GyM0dkWuKJQAr7HYYxiLoQuqsXK5aQLp0PfWwjQZCXINTaeL-J5ksoR5w1kqnD4RlR3mvY_2ca-gHlT7cfDxP6LVkhBpSfQAhTxfFhaHrwUJBk08E2CNcfRU-gbwswm4meCQNP8YK9cBkxZrfp8niG5l5mFx_vcsRCzVMMIAodRwoxSoUm-nWBwWCmW_oOp_HAQx4pkmcyI8RNZidl8kuo",
      homeActionLabel: "Support This Program",
      isFeaturedOnHome: false,
      order: 8,
      isActive: true,
    },
    {
      title: "Humanity & Dignified Cremation Rites",
      slug: "humanity-dignified-cremation-rites",
      category: "essentials",
      badge: "340+ Souls Given Dignified Farewell",
      tag: "Humanity Seva",
      description:
        "Ensuring every unclaimed or destitute soul receives respectful final rites according to their faith, with full spiritual dignity and compassion.",
      suggestedAmount: 2100,
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCUHBuE8MdF4RafL0yuzOC2-0lN6sELKn67U1xhb7y2B7Eh2FtafXR-lqIVUuPFvcuMeUF0hFEjrKbwbX8ZyB91OJmxXGbGjuafcoqgGypKsdslrIJapUTiOQby4UujYtjrV5431bbnH-lZJxGn9_dLjqtGBt4asiNldClvJVi7oz5-0DRck9hsMmyQD78OI-ppRdzGZAJ1O28yjPfYy5pV7Ic-CQKd7iQvylPZs8E",
      homeActionLabel: "Support This Program",
      isFeaturedOnHome: false,
      order: 9,
      isActive: true,
    },
  ];
}

export function getDefaultGalleryItems(): IGalleryItem[] {
  return [
    {
      title: "Dignified Street Rescue & Shelter",
      description:
        "Responding to a helpline call near Kodinar Road, our team safely welcomed an elderly distressed citizen into the ashram.",
      category: "rescue",
      categoryLabel: "Rescue Operations",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBBUCYzt_vJCnCFBYKSFOTG3z3a1-TlYBeKUdDJi6HsgQPKfFAhc3w0JITXV2vHGHh-Unqk_6BkrSmvaaLXohl6Td-Ip2fATQKs5EcyAo4pYDDysfb-QCKXVadkKlxoR3Z8lpoeKTaaL5vfJBZhIQ0hwQCtC4Ynw1D2Q1b5Yz8GEiXI_huJ2A5ufsxIgKLkUvqUYFC-2tSssQbbAdXUR6uM-wRSYEYEB8afePAhvZA",
      heightClass: "h-80",
      isFeaturedOnHome: false,
      homeLabel: "Street Rescue",
      order: 1,
      isActive: true,
    },
    {
      title: "Sacred Somnath Darshan & Dhvajarohan",
      description:
        "80+ ashram residents experienced spiritual peace during a special puja and flag-hoisting ceremony at Somnath Mahadev Temple.",
      category: "somnath",
      categoryLabel: "Somnath & Community Events",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAOxNO9EwKXUI9lB2FBP17dnIxA1XToTabStKukpR-XcV6nQwhHIXKfHaN7JAeWnupbCNQr2NtsUhZodz7MQmt8UpkLkyQtKkIe5X8nzEU6bnOslP8ONuntYkS184JGy0A23dQb46uTY-ea1u6hJeoo_CZF8XqxKZWNMnt6Tr-O39tNxWM2EzZ3jnTDh0cXG9sq1nu4neUGm_0Xeubz69cNijVcr27CD4ud-T2_93g",
      heightClass: "h-64",
      isFeaturedOnHome: true,
      homeLabel: "Somnath Darshan",
      order: 2,
      isActive: true,
    },
    {
      title: "Daily Annakshetra Khichdi Seva",
      description:
        "Nutritious, freshly prepared meals served twice daily with love and respect to every resident at our Somnath & Mehsana campuses.",
      category: "annakshetra",
      categoryLabel: "Annakshetra Seva",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDg_7sOGXuuMsrBb51rt8J3lw2IlD6XzMe6Gtaf13eLwGML4XfYeTZu41mKZjexwrE_zP-7oSNNBL0IXw0kXIIrDQaQRPpvsEm8Wefbj9rRV_JNbfdys3T9MpwVquJ6yny_8KU5hfNvtTqeU5wzJTmLH-hllCBKJRrsej2JRvUXBJKdqsekFrkfGy1vZqHxmI1_I_rHEvEs0u_rp-6WzJoQaBw49dkKOQE1HdfYtAE",
      heightClass: "h-72",
      isFeaturedOnHome: false,
      homeLabel: "Annakshetra",
      order: 3,
      isActive: true,
    },
    {
      title: "Reunited After 10 Years",
      description:
        "A young man missing from Mumbai for a decade was rehabilitated at our ashram and joyfully reunited with his family.",
      category: "reunion",
      categoryLabel: "Family Reunions",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC55S3c1jFa7yPNM4f0-q4GYmxTrvM8Rlz22GZJaB3BYoGmJ5E6t81_DKGfbjT0C3FZ45qlSLIwi1KnIV70Es7MERG_Yz4gmbmL0ikrgdusglNJ_0S7u1icdqVvUPrjC8321YfJhgKCmt8cBhs4dW3XA8Q64SICheH1z62LYPxHQALO_HDlc3I0nV4wcvuIKdyoh3vgWwOj7BD0_qqer1DQOMcSesbXyCdnGDJe7sg",
      heightClass: "h-96",
      isFeaturedOnHome: true,
      homeLabel: "Family Reunion",
      order: 4,
      isActive: true,
    },
    {
      title: "Routine Medical & Psychiatric Care",
      description:
        "Regular health checkups, wound care, and psychiatric consultations ensure holistic healing for every resident.",
      category: "health",
      categoryLabel: "Health Camps",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuByyOB0AWozMGlpSndESr2sYoB1oty5reyu3b2dbuYWQk75QoexIwO6RnhWY-vxU8x2sucqoHsN4pBhYC0RhENp0zTiUQ4n6mRUJ7kgbEIYbHVmCgm9Ocp7FJf-JwxVLtx4pn6INMFUX1PSRKCpMGZM-l9HiSNbXRGbhboAxA5kqiLr-2xN5tmhs0WnJiaiSqZKIGXe7CqCy1TEhXF2KETqE2q_aN3Plu3GgYqlpfQ",
      heightClass: "h-64",
      isFeaturedOnHome: false,
      homeLabel: "Medical Care",
      order: 5,
      isActive: true,
    },
    {
      title: "Midnight Highway Rescue",
      description:
        "Our rescue vehicle operates round-the-clock, bringing stranded and mentally distressed individuals to safety.",
      category: "rescue",
      categoryLabel: "Rescue Operations",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuC4tFRHOg4aiXxu2F92nbYalhb19XYEaDKjkpN5AY9q0E6YYAHHBMIMRas5GC3cz-YVPlACuXCyibxYjtzgZ6DYPO3xSNYktJc5qzhcns-x_If8lSUgBG6vyHE2EN-2jGDZayo6ANUMY8YAiYr6_0xr2sVES43kN2VgK0O1IoEATev-wXrKkuJluske7zssyq5_uX5GuqGDCqc7K7vPfBHxJ6S15sxjw2eKMF1UZFc",
      heightClass: "h-72",
      isFeaturedOnHome: false,
      homeLabel: "Midnight Rescue",
      order: 6,
      isActive: true,
    },
    {
      title: "Dignity & Grooming Seva",
      description:
        "Fresh haircuts, clean cotton attire, and gentle personal care restore confidence and humanity for newly rescued residents.",
      category: "rescue",
      categoryLabel: "Rescue Operations",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCzsKfq3zVxXBT7xgBG62KGwzOJcMnAwjR2FkiECz2jHyzO8TXhgOLEiw13GcaTYdkZDuivCHkEMssK1wNHQMZEJ6Esm2mC8wZtegtC877hfD0CerCnbtkFfoIiawDEeXBelQrqseiD9uMn55IU77Jo8iMxfadJdRArSswUk-a9iiqq6EsKPtSGyHctzGbDHVHtEDb9nm5Lw0XZ4pxBp9OkvCP-PYTGcjNA5TWLMXU",
      heightClass: "h-80",
      isFeaturedOnHome: true,
      homeLabel: "Dignity & Grooming",
      order: 7,
      isActive: true,
    },
    {
      title: "Evening Aarti & Annakshetra",
      description:
        "Warm evening aarti and freshly served dinner shared together in peace, devotion, and community warmth.",
      category: "annakshetra",
      categoryLabel: "Annakshetra Seva",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAE_9kFHxByByImy0mQ_yUpHSsuaCoSxbF3SsMBU3v8NoYaAVWrIUZEOdl3qwv4uPri9WQbqYIUM42Wtj5lj95a4GY4NuP40q3CAo2M1hF12xMeNuyVjtxfUKCBPdbm5FTXUjwYjFxJJByDl7RRl2rDSIqvN1nQwYYbYuGtrWIcyoSNScagN_EEb-BFpkjkHFFslwaHe5s-zXBvrxoQQqkPMDTPiLwjWRmkBPYScxM",
      heightClass: "h-80",
      isFeaturedOnHome: true,
      homeLabel: "Evening Annakshetra",
      order: 8,
      isActive: true,
    },
  ];
}

export function getDefaultVideoStories(): IVideoStory[] {
  return [
    {
      title: "From Street Distress to Peaceful Sanctuary",
      description:
        "Follow the inspiring 30-day transformation of a young resident who found warmth, hygiene, and brotherhood at Niradhar No Aadhar.",
      durationLabel: "02:45 • Rescue & Recovery",
      thumbnailUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBV6J1t0ysgFDUNLRyobO6zBNQWDLaeQcUvOjVpu1U6iZ5dRy89dF4YtIhdiTVoBCCSGOOUwff7e1M-zDLGMsouWuxp_5MRdvtgZgpAZTPnABkhB9kKLrf_X6r5zmqLS_GTQpu8MDZmaEeTB-toW8nQiGXfTBJKReSk9f2bMjGRUb1GdleQtAWM_GvbnayeHUJTRbrgItKPgpTUlbndZTFPhXXUvAv0GnVNimKD5QM",
      videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      autoplayLoop: true,
      order: 1,
      isActive: true,
    },
    {
      title: "A Day Inside Somnath Ashram",
      description:
        "Experience the rhythm of morning prayers, freshly cooked khichdi seva, and evening bhajans shared by our 80+ residents.",
      durationLabel: "01:50 • Daily Seva",
      thumbnailUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDPBduiXcfHNnp8pZrXwXIlFh2CYznjUy2FM_9RprncpFo0PyA8Vycjd_CxoAvUXpAmuVJ1A_tfBBve40XqLKL5JLUsYCE4wuD3_0afmPh4V_r3iQi1ZahD_UMyhQiFQNOJnjCqGHVUZFKaEGqhFuA3ANYAa9NeG43TO8_h4ved23LZTlCbPkribgd-mHJUc2ywUR44ooGVIHG4qaa6pcx7rmCvFQdisEnAw95c9Bw",
      videoUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
      autoplayLoop: true,
      order: 2,
      isActive: true,
    },
  ];
}

export function getDefaultTeamMembers(): ITeamMember[] {
  return [
    {
      name: "Rameshbhai Patel",
      role: "Founder & Managing Trustee",
      bio: "Leads daily ashram operations across Somnath and Mehsana with 12+ years of grassroots seva.",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuCRjFFm_q97C6DYrXuqYAkphr1QE2ZtxyULIbt6FgIef8TkM_WogUhUQMUIeokrxqYLesqybqOdpexPgWyk0Iid-8Fhx2fcTx8xqOG9v-Gr5RufsCSmp_1BpY-CRDp2vjIwz69FvwEZQdFKJtIXiC3p1iis61_c0b1p1ayACCEFGu8Rcb3S2XKZ3bJvjYlRB-ehbcoifd9E_JuveuDy1VU_EOPO8Jncbe_TQtuzq94",
      order: 1,
      isActive: true,
    },
    {
      name: "Dr. Kavita Mehta",
      role: "Visiting Physician (MD)",
      bio: "Conducts weekly geriatric health checkups, chronic illness management, and emergency triage.",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAJFpO0NEe4QjYbOdTrIJdmfK7sfNHTNpJdZO6qLrTFVkLo2N6Mmc-iNS8L3h9q1CXeqwHBdvBT-FMCf4BibQZqtcGCq4pZ3O0HZjrY53nL2wLxo2rALktxIWCCVIiXNyPv2Cua_TgX5TryVV1Dw5rAST9E8QMoVLr_oPCZlIs68GO3ETcWO3w9Yt1LJVaYRMvkdTE7aS5hlJthRTXc5nKSHA8gophvTeddMS5FPj8",
      order: 2,
      isActive: true,
    },
    {
      name: "Siddharth Joshi",
      role: "Mental Health Counselor",
      bio: "Specializes in trauma recovery, psychiatric rehabilitation, and family reunification therapy.",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuBTAsQOoq43JJMjEvVtrzFNb96ypx2TKwM4wQk3e-p9nyp2Akliyv8pqaT-foGHy9lwZYD0DrSByu1ehqwK_FlkwLLehEMtZNk9A2UNMjfBMy4PNj_avSKHkarKS5bf-HnjaYQw7zK1ypiHH6MUCcSxDr7-ND-lvmHUc_50CR-Affw8zRG_-ffsFCHAWKDqpCzm53-ndzT3GzkMnqOV2GCpLoRkqKhbvNRRuhP0uKA",
      order: 3,
      isActive: true,
    },
    {
      name: "Maheshbhai Solanki",
      role: "24/7 Rescue Lead",
      bio: "Coordinates round-the-clock highway and city rescue calls across Gujarat’s districts.",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuDqHzn2tz6zYQG6g-Cpjy_5y7p1Wyz6hnEL2TKW8fR1MO7IJQkbJUt371l7STpLmC1LR3puY9qog9h0JvgqZIOANitjMxH1c60HTL2MPhI5nz6b4wwRuX25kRyWwyvmtl_4V5TmUnluSj7awJpIvrtY3odaR-hMJ4uqh36xQUSncmfbbzWeVhqjvysde9FQoX8PSi5DVgVwyzmFVXElmYPimtI8sXgBrph-TyaGWv8",
      order: 4,
      isActive: true,
    },
  ];
}

export function getDefaultTestimonials(): ITestimonial[] {
  return [
    {
      name: "Rameshbhai Patel",
      subtitle: "Reunited Family Member",
      quote:
        "“After 10 years of searching for my younger brother, Niradhar No Aadhar traced us from Mumbai and reunited him with our family. Words cannot express our gratitude.”",
      initial: "R",
      colorVariant: "primary",
      order: 1,
      isActive: true,
    },
    {
      name: "Dr. Kavita Desai",
      subtitle: "Monthly Patron, Ahmedabad",
      quote:
        "“I visited the Somnath campus unannounced and was moved by the cleanliness, fresh food, and genuine love the volunteers show to every resident.”",
      initial: "D",
      colorVariant: "tertiary",
      order: 2,
      isActive: true,
    },
    {
      name: "Harshad Joshi",
      subtitle: "Volunteer & Supporter, Rajkot",
      quote:
        "“Their 24/7 helpline actually works. We called at 11 PM for an elderly man on the highway, and their rescue van arrived within 40 minutes.”",
      initial: "H",
      colorVariant: "secondary",
      order: 3,
      isActive: true,
    },
  ];
}
