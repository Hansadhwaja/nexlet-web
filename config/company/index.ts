import { LegalSectionData } from "@/types/Legal"

export const companyConfig = {
  // Company identity
  company: {
    name: "DailyDabba",
    legalName: "DailyDabba",
    tagline: "Homemade Food, Closer to Home",
    description:
      "Discover local home chefs and enjoy fresh, comforting homemade meals every day.",
    foundedYear: 2026,
  },

  // Application
  app: {
    name: "DailyDabba",
    url: process.env.NEXT_PUBLIC_APP_URL || "https://dailydabbadev.vercel.com",
    launchStatus: "coming-soon" as "coming-soon" | "live",
    defaultLocale: "en",
    supportedLocales: ["en", "ar"],
  },

  // Contact information (dummy data)
  contact: {
    email: "hello@dailydabba.example.com",
    supportEmail: "support@dailydabba.example.com",
    phone: "+91 90000 00000",
    address: {
      street: "123 Example Street",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
      postalCode: "400001",
    },
  },

  // Brand assets
  branding: {
    logo: "/logo.png",
    logoDark: "/logo-dark.png",
    favicon: "/favicon.ico",
    ogImage: "/images/dailydabba-og.png",
  },

  // Social media placeholders
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
    youtube: "",
    x: "",
  },

  // Application routes
  routes: {
    home: "/",
    about: "/about",
    chefs: "/chefs",
    joinWaitlist: "/join-waitlist",
    contact: "/contact",
    privacyPolicy: "/privacy-policy",
    termsOfService: "/terms",
  },

  // SEO defaults
  seo: {
    title: "DailyDabba | Homemade Food, Closer to Home",
    titleTemplate: "%s | DailyDabba",

    description:
      "Discover local home chefs and enjoy fresh, homemade meals with DailyDabba. Join our waitlist to be among the first to experience homemade food, closer to home.",

    socialDescription:
      "Discover local home chefs and enjoy fresh, homemade meals with DailyDabba.",

    keywords: [
      "DailyDabba",
      "homemade food",
      "home chefs",
      "home-cooked meals",
      "daily meal plans",
      "Indian food",
      "food delivery",
    ],

    locale: "en_IN",
    language: "en",
  },

  // Business defaults (dummy values)
  business: {
    type: "Food Marketplace",
    serviceAreas: ["Mumbai"],
    currency: "INR",
    currencySymbol: "₹",
  },

  // Launch and waitlist
  launch: {
    showAnnouncement: true,
    announcementText: "DailyDabba is coming soon!",
    waitlistEnabled: true,
    waitlistSuccessMessage:
      "You're on the list! We'll let you know when DailyDabba launches.",
  },

  // UI preferences
  ui: {
    defaultTheme: "light" as "light" | "dark" | "system",
    enableDarkMode: true,
  },

  // Copyright
  copyright: {
    startYear: 2026,
    holder: "DailyDabba",
    text: "All rights reserved.",
  },

  legal: {
    privacyPolicy: {
      title: "Privacy Policy",
      description:
        "Learn how DaillyDabba collects, uses, stores, and protects your personal information.",
      path: "/privacy-policy",
      lastUpdated: "2026-10-24",

      sections: [
        {
          id: "introduction",
          title: "1. Introduction",
          content: [
            {
              type: "paragraph",
              content:
                'This Privacy Policy explains how {company} ("we", "us", or "our") collects, uses, stores, and shares information when you visit our website, join our waitlist, or use our services.',
            },
            {
              type: "paragraph",
              content:
                "We aim to connect people with local home chefs and homemade meals. This policy applies to information collected through our website at {appUrl} and through related services that we operate.",
            },
            {
              type: "paragraph",
              content:
                "By using our website, you acknowledge that you have read this policy. Where consent is legally required for a particular activity, we will seek that consent separately.",
            },
          ],
        },
        {
          id: "information-collected",
          title: "2. Information We Collect",
          content: [
            {
              type: "paragraph",
              content: "Depending on how you interact with us, we may collect:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Contact information",
                  content:
                    "Your name, email address, and phone number when you join our waitlist or contact us.",
                },
                {
                  label: "Preferences",
                  content:
                    "Food preferences, preferred meals, meal-plan interests, and general location or area details that you choose to provide.",
                },
                {
                  label: "Usage information",
                  content:
                    "Information about how you interact with our website, such as visited pages, referring pages, device type, and diagnostic data, where collected.",
                },
                {
                  label: "Communications",
                  content:
                    "Information you include when contacting our support team or responding to our messages.",
                },
                {
                  label: "Technical information",
                  content:
                    "IP address, browser details, and cookies or similar technologies, where these are used by our website or service providers.",
                },
              ],
            },
            {
              type: "paragraph",
              content:
                "Please do not submit sensitive personal information unless it is specifically requested and necessary for a stated purpose.",
            },
          ],
        },
        {
          id: "how-we-use-data",
          title: "3. How We Use Your Information",
          content: [
            {
              type: "paragraph",
              content: "We may use your information to:",
            },
            {
              type: "list",
              items: [
                {
                  content: "Operate and maintain our website and services.",
                },
                {
                  content:
                    "Manage waitlist registrations and communicate launch updates.",
                },
                {
                  content:
                    "Understand your meal preferences and interest in our planned services.",
                },
                {
                  content:
                    "Respond to questions, provide support, and improve the user experience.",
                },
                {
                  content:
                    "Detect abuse, prevent fraud, and protect our systems.",
                },
                {
                  content:
                    "Meet applicable legal obligations and establish or defend legal claims where necessary.",
                },
              ],
            },
            {
              type: "paragraph",
              content:
                "We will use personal information for purposes compatible with the purpose for which it was collected, as permitted by applicable law. We will seek any additional consent required by law.",
            },
          ],
        },
        {
          id: "sharing-information",
          title: "4. How We Share Your Information",
          content: [
            {
              type: "paragraph",
              content:
                "We do not sell your personal information. We may share information in the following limited circumstances:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Service providers",
                  content:
                    "With trusted providers that support website hosting, database management, communications, analytics, security, and other operational functions.",
                },
                {
                  label: "Business operations",
                  content:
                    "With authorised team members who need access to information to perform their responsibilities.",
                },
                {
                  label: "Legal requirements",
                  content:
                    "When disclosure is required by applicable law, a valid legal process, or a lawful request from a competent authority.",
                },
                {
                  label: "Protection and safety",
                  content:
                    "When reasonably necessary to protect our rights, users, property, systems, or the safety of others.",
                },
                {
                  label: "Business transfers",
                  content:
                    "In connection with a merger, acquisition, restructuring, financing, or transfer of business assets, subject to applicable legal requirements.",
                },
              ],
            },
            {
              type: "paragraph",
              content:
                "If DaillyDabba introduces customer-to-chef matching, ordering, or delivery features, relevant information may be shared with participating chefs, delivery partners, or other service providers when necessary to provide those features. We will explain applicable data sharing practices as those services become available.",
            },
          ],
        },
        {
          id: "cookies-and-tracking",
          title: "5. Cookies and Similar Technologies",
          content: [
            {
              type: "paragraph",
              content:
                "Our website may use cookies, local storage, and similar technologies to support essential functionality, remember preferences, maintain security, and understand website performance.",
            },
            {
              type: "paragraph",
              content:
                "Where analytics or other non-essential technologies are used, we will provide any notices and consent choices required by applicable law.",
            },
            {
              type: "paragraph",
              content:
                "You may be able to manage cookies through your browser settings. Disabling certain cookies may affect the availability or functionality of some website features.",
            },
          ],
        },
        {
          id: "data-retention",
          title: "6. Data Retention",
          content: [
            {
              type: "paragraph",
              content:
                "We retain personal information only for as long as reasonably necessary to fulfil the purposes described in this policy, including managing waitlist registrations, communicating with users, maintaining security, resolving disputes, and meeting legal obligations.",
            },
            {
              type: "paragraph",
              content:
                "Retention periods depend on the type of information, the purpose for which it was collected, whether you remain on our waitlist, and any applicable legal requirements.",
            },
            {
              type: "paragraph",
              content:
                "When information is no longer required, we will take reasonable steps to delete it or anonymise it, subject to applicable law and legitimate recordkeeping requirements.",
            },
          ],
        },
        {
          id: "data-security",
          title: "7. Data Security",
          content: [
            {
              type: "paragraph",
              content:
                "We use reasonable technical, organisational, and administrative measures designed to protect personal information against unauthorised access, disclosure, alteration, loss, or misuse.",
            },
            {
              type: "paragraph",
              content:
                "No website, electronic transmission, or storage system can be guaranteed to be completely secure. Although we work to protect your information, we cannot guarantee absolute security.",
            },
            {
              type: "paragraph",
              content:
                "If a personal data breach occurs, we will take appropriate steps and provide notifications where required by applicable law.",
            },
          ],
        },
        {
          id: "your-rights",
          title: "8. Your Privacy Rights and Choices",
          content: [
            {
              type: "paragraph",
              content:
                "Depending on your location and applicable law, you may have rights to request access to your personal information, correction of inaccurate information, deletion, a copy of certain information, or withdrawal of consent.",
            },
            {
              type: "paragraph",
              content:
                "You may also request that we stop sending optional promotional or launch communications. Necessary service-related or legally required communications may still be sent where permitted by law.",
            },
            {
              type: "paragraph",
              content:
                "To submit a privacy request, contact us using the details in the Contact Us section. We may need to verify your identity before acting on a request. We will respond in accordance with applicable legal requirements.",
            },
            {
              type: "paragraph",
              content:
                "Withdrawing consent does not affect the lawfulness of processing carried out before withdrawal. Some information may need to be retained where required or permitted by law.",
            },
          ],
        },
        {
          id: "international-transfers",
          title: "9. Data Processing and Transfers",
          content: [
            {
              type: "paragraph",
              content:
                "Our service providers may process or store information in locations other than your place of residence. Where personal information is transferred across borders, we will take steps required by applicable law to protect that information.",
            },
            {
              type: "paragraph",
              content:
                "Access to personal information is limited to people and service providers who reasonably need it for authorised purposes, subject to appropriate safeguards.",
            },
          ],
        },
        {
          id: "third-party-services",
          title: "10. Third-Party Websites and Services",
          content: [
            {
              type: "paragraph",
              content:
                "Our website may contain links to third-party websites, platforms, or services. Those third parties may have their own privacy policies and practices.",
            },
            {
              type: "paragraph",
              content:
                "We do not control the privacy practices of third-party services and are not responsible for their independent handling of your information. We encourage you to review their privacy policies before providing personal information to them.",
            },
          ],
        },
        {
          id: "children-privacy",
          title: "11. Children's Privacy",
          content: [
            {
              type: "paragraph",
              content:
                "Our website is not intended to be used by children who are not legally permitted to provide their personal information independently under applicable law.",
            },
            {
              type: "paragraph",
              content:
                "We do not knowingly collect personal information from children in circumstances where doing so would violate applicable law. If you believe a child has provided personal information to us improperly, please contact us so that we can review the matter and take appropriate action.",
            },
          ],
        },
        {
          id: "policy-changes",
          title: "12. Changes to This Privacy Policy",
          content: [
            {
              type: "paragraph",
              content:
                "We may update this Privacy Policy to reflect changes to our services, data practices, technology, or legal obligations.",
            },
            {
              type: "paragraph",
              content:
                "When we make changes, we will update the Last updated date on this page. Where required by law, we will provide additional notice or obtain consent for material changes.",
            },
            {
              type: "paragraph",
              content:
                "We encourage you to review this page periodically to understand how we handle personal information.",
            },
          ],
        },
        {
          id: "privacy-contact",
          title: "13. Contact Us",
          content: [
            {
              type: "paragraph",
              content:
                "If you have questions about this Privacy Policy, wish to exercise your privacy rights, or have a concern about our handling of personal information, please contact us:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Company",
                  content: "{company}",
                },
                {
                  label: "Email",
                  content: "{email}",
                },
                {
                  label: "Support",
                  content: "{supportEmail}",
                },
                {
                  label: "Address",
                  content: "{street}, {city}, {state}, {postalCode}, {country}",
                },
              ],
            },
          ],
        },
      ] satisfies LegalSectionData[],
    },

    termsOfService: {
      title: "Terms of Service",
      description:
        "Review the terms and conditions for accessing and using DaillyDabba.",
      path: "/terms",
      lastUpdated: "2026-10-24",

      sections: [
        {
          id: "acceptance",
          title: "1. Acceptance of These Terms",
          content: [
            {
              type: "paragraph",
              content:
                'These Terms of Service ("Terms") govern your access to and use of the website and services provided by {company} ("we", "us", or "our").',
            },
            {
              type: "paragraph",
              content:
                "By accessing or using our website, you agree to these Terms to the extent permitted by applicable law. If you do not agree, please discontinue use of the website.",
            },
            {
              type: "paragraph",
              content:
                "If you use our services on behalf of an organisation, you confirm that you are authorised to accept these Terms on its behalf.",
            },
          ],
        },
        {
          id: "about-service",
          title: "2. About DaillyDabba",
          content: [
            {
              type: "paragraph",
              content:
                "{company} is being developed as a platform intended to help customers discover local home chefs and homemade meal options.",
            },
            {
              type: "paragraph",
              content:
                "Features, service areas, menus, meal plans, ordering, payments, and delivery arrangements may change as we develop and launch the platform. A listing, announcement, or sample profile does not guarantee that a chef or meal is currently available.",
            },
            {
              type: "paragraph",
              content:
                "Unless expressly stated otherwise, information presented as a sample or preview is illustrative and should not be treated as a confirmed offer to sell food or provide a service.",
            },
          ],
        },
        {
          id: "eligibility",
          title: "3. Eligibility",
          content: [
            {
              type: "paragraph",
              content:
                "You may use our website only if you can legally agree to these Terms under applicable law. If you are below the age of majority in your jurisdiction, you may use the website only with the involvement and permission of a parent or legal guardian where required by law.",
            },
            {
              type: "paragraph",
              content:
                "By using our website, you represent that the information you provide is accurate to the best of your knowledge and that you will update it when reasonably necessary.",
            },
          ],
        },
        {
          id: "waitlist",
          title: "4. Waitlist Registration",
          content: [
            {
              type: "paragraph",
              content:
                "You may register for the DaillyDabba waitlist by providing the information requested on our website. You agree to submit accurate information and not to impersonate another person or register using someone else's contact details without permission.",
            },
            {
              type: "paragraph",
              content:
                "Joining the waitlist is free unless we explicitly state otherwise. Registration does not create a customer account, guarantee acceptance, reserve a meal, establish a service contract, or guarantee access to the platform when it launches.",
            },
            {
              type: "paragraph",
              content:
                "We may manage, limit, suspend, or close waitlist registration at our discretion, subject to applicable law.",
            },
          ],
        },
        {
          id: "communications",
          title: "5. Communications",
          content: [
            {
              type: "paragraph",
              content:
                "By joining the waitlist, you agree that we may contact you about your registration, service announcements, launch updates, and other communications related to DaillyDabba, subject to applicable law.",
            },
            {
              type: "paragraph",
              content:
                "Where marketing consent is required, we will obtain it separately. You may opt out of promotional communications using the available unsubscribe option or by contacting us. We may continue to send essential administrative or legally required messages where permitted by law.",
            },
          ],
        },
        {
          id: "accounts-and-accuracy",
          title: "6. Accounts and Information Accuracy",
          content: [
            {
              type: "paragraph",
              content:
                "If we introduce accounts or additional platform features, you may be required to provide further information and follow additional terms applicable to those features.",
            },
            {
              type: "paragraph",
              content:
                "You are responsible for keeping any account credentials confidential and for activity carried out through your account, to the extent provided by applicable law. You must promptly notify us if you suspect unauthorised account access.",
            },
            {
              type: "paragraph",
              content:
                "We may restrict access to an account or request information needed to protect the platform, verify registration details, or comply with legal obligations.",
            },
          ],
        },
        {
          id: "acceptable-use",
          title: "7. Acceptable Use",
          content: [
            {
              type: "paragraph",
              content:
                "You agree to use our website lawfully and responsibly. You must not:",
            },
            {
              type: "list",
              items: [
                {
                  content:
                    "Use the website for fraud, unlawful activity, harassment, or any purpose that violates another person's rights.",
                },
                {
                  content:
                    "Submit false, misleading, defamatory, or unauthorised information.",
                },
                {
                  content:
                    "Attempt to gain unauthorised access to accounts, systems, databases, or restricted areas.",
                },
                {
                  content:
                    "Introduce malware, interfere with website operations, or disrupt other users' access.",
                },
                {
                  content:
                    "Scrape, copy, reverse engineer, or commercially exploit website content except where permitted by law or expressly authorised by us.",
                },
                {
                  content:
                    "Use automated systems to abuse registration, overwhelm our services, or collect personal information without proper authorisation.",
                },
              ],
            },
            {
              type: "paragraph",
              content:
                "We may investigate suspected violations and take reasonable action, including restricting access or reporting unlawful conduct to the appropriate authorities where necessary.",
            },
          ],
        },
        {
          id: "chef-and-listing-information",
          title: "8. Chefs, Listings, and Service Information",
          content: [
            {
              type: "paragraph",
              content:
                "Any chef profiles, menus, meal descriptions, prices, photographs, availability information, ratings, or service details displayed on the website may be provided by us or by third parties.",
            },
            {
              type: "paragraph",
              content:
                "We aim to present information clearly but cannot guarantee that every listing, image, description, price, availability detail, or other item of information is always complete, accurate, current, or available.",
            },
            {
              type: "paragraph",
              content:
                "Unless explicitly confirmed through an available ordering process, a listing or preview does not constitute a confirmed offer, reservation, or agreement to supply a meal.",
            },
            {
              type: "paragraph",
              content:
                "If chef onboarding or marketplace features become available, participating chefs may be subject to additional eligibility, verification, food safety, and service requirements.",
            },
          ],
        },
        {
          id: "food-safety-and-allergens",
          title: "9. Food Safety, Allergens, and Dietary Information",
          content: [
            {
              type: "paragraph",
              content:
                "Food preparation, ingredients, allergens, cross-contact, nutritional content, and dietary suitability are important considerations. Information about meals must be reviewed carefully before making food choices.",
            },
            {
              type: "paragraph",
              content:
                "Dietary labels and meal descriptions should not be treated as a guarantee that a meal is free from a particular ingredient, allergen, or risk of cross-contact unless that information is expressly verified and communicated by the responsible provider.",
            },
            {
              type: "paragraph",
              content:
                "If you have a food allergy or a dietary requirement that could affect your safety, contact the responsible provider for confirmation before ordering or consuming a meal.",
            },
            {
              type: "paragraph",
              content:
                "Where food marketplace services become available, the respective responsibilities of DaillyDabba, chefs, and other providers will be governed by applicable law and any additional terms presented during the relevant transaction.",
            },
          ],
        },
        {
          id: "orders-payments-and-delivery",
          title: "10. Orders, Payments, and Delivery",
          content: [
            {
              type: "paragraph",
              content:
                "Ordering, payment processing, subscriptions, meal plans, cancellations, refunds, and delivery may not be available during the pre-launch stage. Any future availability will depend on the features we introduce.",
            },
            {
              type: "paragraph",
              content:
                "If these features are introduced, the applicable price, taxes, delivery charges, payment terms, fulfilment arrangements, cancellation rules, and refund conditions will be communicated through the relevant checkout process or additional terms.",
            },
            {
              type: "paragraph",
              content:
                "An order will be considered accepted only when the applicable ordering process confirms acceptance. Submitting a request or viewing a menu alone does not guarantee fulfilment.",
            },
            {
              type: "paragraph",
              content:
                "Nothing in these Terms excludes or limits any consumer right or remedy that cannot lawfully be excluded or limited.",
            },
          ],
        },
        {
          id: "cancellations-and-refunds",
          title: "11. Cancellations, Refunds, and Complaints",
          content: [
            {
              type: "paragraph",
              content:
                "Any cancellation, refund, replacement, or complaint procedure for future orders will be explained in the applicable transaction terms or policy made available when the service launches.",
            },
            {
              type: "paragraph",
              content:
                "If you have a concern about a future order, you should contact our support team using the contact details provided on the website. We will review the matter in accordance with the applicable policy and law.",
            },
            {
              type: "paragraph",
              content:
                "These Terms do not remove statutory rights that apply to you, including any applicable rights concerning defective services, refunds, or consumer complaints.",
            },
          ],
        },
        {
          id: "intellectual-property",
          title: "12. Intellectual Property",
          content: [
            {
              type: "paragraph",
              content:
                "Unless otherwise indicated, the website and its original content, branding, design, graphics, text, software, and other materials are owned by or licensed to {company} and are protected by applicable intellectual property laws.",
            },
            {
              type: "paragraph",
              content:
                "You may access and use the website for personal, lawful purposes. You must not reproduce, distribute, modify, publicly display, sell, or commercially exploit our materials without prior permission, except where permitted by applicable law.",
            },
            {
              type: "paragraph",
              content:
                "Third-party names, logos, photographs, and materials remain the property of their respective owners and may be subject to separate usage restrictions.",
            },
          ],
        },
        {
          id: "user-submissions",
          title: "13. User Submissions and Feedback",
          content: [
            {
              type: "paragraph",
              content:
                "If you submit feedback, suggestions, reviews, messages, or other content to us, you confirm that you have the right to provide that content and that it does not unlawfully infringe another person's rights.",
            },
            {
              type: "paragraph",
              content:
                "You retain ownership of content you own. You grant us permission to use, reproduce, and evaluate feedback for the purpose of operating, improving, and developing our services, subject to applicable law and our Privacy Policy.",
            },
            {
              type: "paragraph",
              content:
                "We may remove content that we reasonably believe violates these Terms, infringes rights, or creates a safety or legal concern.",
            },
          ],
        },
        {
          id: "third-party-services",
          title: "14. Third-Party Services and Links",
          content: [
            {
              type: "paragraph",
              content:
                "Our website may link to or integrate with third-party websites, payment providers, communication services, or other external services.",
            },
            {
              type: "paragraph",
              content:
                "Third-party services may be governed by their own terms, privacy policies, and operating practices. We do not control independent third-party services and are not responsible for their content or actions, except to the extent responsibility cannot be excluded under applicable law.",
            },
            {
              type: "paragraph",
              content:
                "Your use of third-party services is subject to the terms applicable to those services.",
            },
          ],
        },
        {
          id: "availability-and-changes",
          title: "15. Website Availability and Changes",
          content: [
            {
              type: "paragraph",
              content:
                "We may update, modify, suspend, or discontinue any part of the website or planned services as we develop the platform.",
            },
            {
              type: "paragraph",
              content:
                "We do not guarantee uninterrupted, error-free, or continuous availability of the website. We may temporarily restrict access for maintenance, security, technical issues, or other operational reasons.",
            },
            {
              type: "paragraph",
              content:
                "We will take reasonable steps to address issues where appropriate, but we cannot guarantee that every defect or interruption will be resolved within a particular period.",
            },
          ],
        },
        {
          id: "disclaimers",
          title: "16. Disclaimers",
          content: [
            {
              type: "paragraph",
              content:
                "To the extent permitted by applicable law, the pre-launch website and its informational content are provided on an as-available basis, without guarantees that all content is complete, accurate, uninterrupted, or suitable for every purpose.",
            },
            {
              type: "paragraph",
              content:
                "Launch dates, proposed features, service areas, meal options, and other forward-looking information are estimates or plans and may change. We do not guarantee that a planned feature or service will be launched.",
            },
            {
              type: "paragraph",
              content:
                "Nothing in these Terms excludes any warranty, representation, or statutory protection that cannot legally be excluded under applicable law.",
            },
          ],
        },
        {
          id: "limitation-of-liability",
          title: "17. Limitation of Liability",
          content: [
            {
              type: "paragraph",
              content:
                "To the maximum extent permitted by applicable law, {company} will not be liable for indirect or consequential losses arising from your use of, or inability to use, the pre-launch website, including loss of anticipated opportunities or data, where such exclusions are legally permitted.",
            },
            {
              type: "paragraph",
              content:
                "Nothing in these Terms excludes or limits liability for fraud, wilful misconduct, death or personal injury where such liability cannot legally be excluded, or any other liability that applicable law requires to remain enforceable.",
            },
            {
              type: "paragraph",
              content:
                "Any liability relating to a future order or paid service will also be subject to the applicable transaction terms and mandatory consumer protections.",
            },
          ],
        },
        {
          id: "indemnity",
          title: "18. Indemnity",
          content: [
            {
              type: "paragraph",
              content:
                "To the extent permitted by applicable law, you may be responsible for losses, claims, or reasonable costs arising directly from your unlawful use of the website, your material breach of these Terms, or your infringement of another person's rights.",
            },
            {
              type: "paragraph",
              content:
                "This section does not require you to indemnify us for losses caused by our own unlawful conduct or exclude any rights that cannot legally be limited.",
            },
          ],
        },
        {
          id: "suspension-and-termination",
          title: "19. Suspension and Termination",
          content: [
            {
              type: "paragraph",
              content:
                "We may suspend or restrict access to the website or any account if reasonably necessary to address a security risk, suspected fraud, unlawful activity, material breach of these Terms, or operational concern.",
            },
            {
              type: "paragraph",
              content:
                "Where appropriate and legally permitted, we will provide notice or an opportunity to resolve the issue. You may stop using the website at any time.",
            },
            {
              type: "paragraph",
              content:
                "Termination does not affect provisions that by their nature should continue to apply, including applicable intellectual property rights, limitations of liability, and dispute-related provisions.",
            },
          ],
        },
        {
          id: "privacy",
          title: "20. Privacy",
          content: [
            {
              type: "paragraph",
              content:
                "Our collection and use of personal information are described in our Privacy Policy. By using the website, you acknowledge that you have had the opportunity to review that policy.",
            },
            {
              type: "paragraph",
              content:
                "Please review our Privacy Policy for details about the information we collect, how we use it, the circumstances in which it may be shared, and the choices available to you.",
            },
          ],
        },
        {
          id: "changes-to-terms",
          title: "21. Changes to These Terms",
          content: [
            {
              type: "paragraph",
              content:
                "We may update these Terms as our website, business model, or services evolve, or to reflect changes in applicable law.",
            },
            {
              type: "paragraph",
              content:
                "We will update the Last updated date when changes are made. Where required by law, we will provide additional notice or obtain any necessary consent.",
            },
            {
              type: "paragraph",
              content:
                "Your continued use of the website after updated Terms take effect constitutes acceptance only to the extent permitted by applicable law. If you do not agree to revised Terms, you should stop using the website.",
            },
          ],
        },
        {
          id: "governing-law",
          title: "22. Governing Law and Disputes",
          content: [
            {
              type: "paragraph",
              content:
                "These Terms are subject to the laws applicable to the services and the parties, without overriding mandatory legal protections that apply to you.",
            },
            {
              type: "paragraph",
              content:
                "Any dispute arising from these Terms will be handled by the courts or other dispute-resolution bodies with jurisdiction under applicable law. Nothing in this section prevents you from exercising a mandatory consumer right or submitting a complaint to a competent authority.",
            },
          ],
        },
        {
          id: "general-provisions",
          title: "23. General Provisions",
          content: [
            {
              type: "paragraph",
              content:
                "If any provision of these Terms is found to be unlawful or unenforceable, the remaining provisions will continue to apply to the extent legally permitted.",
            },
            {
              type: "paragraph",
              content:
                "Our failure to enforce a provision immediately does not necessarily waive our right to enforce it later.",
            },
            {
              type: "paragraph",
              content:
                "These Terms, together with any policies or additional terms expressly incorporated by reference, govern your use of the website. Additional terms may apply to particular services when they are introduced.",
            },
          ],
        },
        {
          id: "terms-contact",
          title: "24. Contact Us",
          content: [
            {
              type: "paragraph",
              content:
                "If you have questions about these Terms or need assistance with our website, you can contact us using the following details:",
            },
            {
              type: "list",
              items: [
                {
                  label: "Company",
                  content: "{company}",
                },
                {
                  label: "Email",
                  content: "{email}",
                },
                {
                  label: "Support",
                  content: "{supportEmail}",
                },
                {
                  label: "Address",
                  content: "{street}, {city}, {state}, {postalCode}, {country}",
                },
              ],
            },
          ],
        },
      ] satisfies LegalSectionData[],
    },
  },
} as const
