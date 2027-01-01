import type { Dictionary } from "./fr";

/** English twin of fr.ts. The `Dictionary` type makes a missing key a compile error. */
export const en: Dictionary = {
  meta: {
    title: "CyberSentinelPro | Law 25 and AI security audits, Laval",
    description:
      "Law 25 compliance and AI security: a fixed-price hybrid audit with adversarial testing of your AI systems, for Quebec companies with 25 to 250 employees.",
    labTitle: "AI Workflows and Agents Lab | CyberSentinelPro",
    labDescription:
      "We design, build and adversarially test AI workflows and agents for Quebec companies: one process at a time, on your tools, with guardrails and evidence.",
    privacyTitle: "Privacy policy | CyberSentinelPro",
    privacyDescription:
      "What personal information CyberSentinelPro collects, why, where it is hosted and how to exercise your rights.",
  },
  hud: {
    nav: {
      solutions: "Solutions",
      sandbox: "Threat Sandbox",
      diagnostic: "Law 25 Diagnostic",
      partners: "Partners",
      lab: "Lab",
    },
    cta: "Free Risk Score",
    telemetry: "SYS.STATUS // LAW25.READY // LAVAL.QC",
    audioOn: "AUDIO: ON",
    audioOff: "AUDIO: OFF",
    audioLabel: "Ambient sound",
    menu: "Menu",
    closeMenu: "Close menu",
    close: "Close",
    skip: "Skip to content",
    localeLabel: "Choose language",
    home: "CyberSentinelPro, home",
  },
  hero: {
    title: "Prove your AI systems actually protect personal information.",
    subtitle:
      "Most Quebec companies have finished their Law 25 paperwork. Few can show that their AI agents, chatbots and integrations hold up under attack. We check both, at a fixed price.",
    primaryCta: "Get my risk score",
    secondaryCta: "Watch an attack get blocked",
    trustLabel: "Frameworks we test against",
    trust: [
      "OWASP LLM Top 10",
      "Quebec Law 25",
      "Agentic Runtime Defense",
      "Bilingual Laval / Greater Montreal",
    ],
  },
  calculator: {
    title: "Law 25 and AI diagnostic",
    intro: "Five steps, about two minutes. The score follows a fixed grid, the same for every company.",
    stepLabel: "Step {current} of {total}",
    back: "Back",
    next: "Continue",
    submit: "See my score",
    submitting: "Calculating…",
    selectRequired: "Choose an answer to continue.",
    headcount: {
      title: "How many employees does your company have?",
      options: { "25-50": "25 to 50", "51-150": "51 to 150", "151-250+": "151 to 250 or more" },
    },
    vertical: {
      title: "What is your sector?",
      options: {
        clinics_health: "Clinics and health",
        accounting_legal: "Accounting and legal firms",
        retail_hospitality: "Multi-location retail and restaurants",
        b2b_saas: "B2B software and tech services",
        other: "Another sector",
      },
    },
    aiStack: {
      title: "Which AI tools does your team use?",
      hint: "Choose all that apply.",
      options: {
        copilot_chatgpt: "Copilot or ChatGPT",
        voice_ai: "Voice AI (reception, call centre)",
        custom_agents_rag: "Custom agents or RAG",
        exploring: "Still exploring",
      },
    },
    controls: {
      title: "What do you already have in place?",
      yes: "Yes",
      no: "No",
      items: {
        privacy_officer: "A person in charge of protecting personal information, designated in writing",
        incident_register: "An up-to-date register of confidentiality incidents",
        efvp: "A privacy impact assessment (PIA) for your technology projects",
      },
    },
    contact: {
      title: "Where should we send your result?",
    },
    result: {
      title: "Your readiness score",
      outOf: "out of 100",
      exposureLabel: "Exposure:",
      tiers: { low: "Low", moderate: "Moderate", high: "High", critical: "Critical" },
      statutory:
        "Under Law 25, the Commission d'accès à l'information can impose administrative monetary penalties of up to $10M or 2% of worldwide turnover. Penal fines can reach $25M or 4%.",
      fixesTitle: "Your three priorities",
      startTitle: "Recommended starting point",
      startTierName: "Hybrid Law 25 and AI governance audit (T1)",
      nextStepTier2:
        "Likely next step: deploying guardrails (T2), since you run agents or voice AI.",
      nextStepDefault: "Then: the posture retainer (T3) keeps your fixes in place.",
      book: "Book the results call (45 min)",
      bookNotice: "The calendar is provided by Cal.com, a third party. It loaded because you clicked “Book”.",
      noBooking: "We will email you within one business day to schedule the results call.",
      deepAudit: "Take the full assessment (40 to 50 questions)",
      restart: "Start over",
      savedError:
        "Your request was not saved. The score below was calculated in your browser. Try sending it again in a moment.",
      retry: "Send again",
      method: "How the score is calculated",
      methodBody:
        "A base of 25 points, plus 25 per control in place. We subtract up to 25 points for your AI tools, 3 to 10 for your sector, and 5 above 150 employees.",
    },
    fixes: {
      appoint_privacy_officer: {
        title: "Designate the person in charge of protecting personal information",
        body: "By default it is the person with the highest authority. Delegate in writing and publish their contact details on your website.",
      },
      open_incident_register: {
        title: "Keep a register of confidentiality incidents",
        body: "Log every incident, even without a risk of serious injury. The Commission can ask for a copy.",
      },
      run_efvp: {
        title: "Run a privacy impact assessment before your next technology project",
        body: "It is required for any system that processes personal information, and before communicating that information outside Quebec.",
      },
      redteam_agents: {
        title: "Test your agents against prompt injection",
        body: "Check that a booby-trapped document or email cannot make them call a tool or reveal data. It is risk #1 in the OWASP LLM Top 10 (2025).",
      },
      secure_voice_recordings: {
        title: "Put rules around voice AI recordings",
        body: "Tell callers, limit how long recordings and transcripts are kept, and check where the vendor hosts them.",
      },
      govern_genai_use: {
        title: "Set rules for Copilot and ChatGPT",
        body: "List the tools in use, spell out what must never be pasted into them, and turn on the settings that keep your data out of training.",
      },
      ai_policy_before_pilot: {
        title: "Adopt an AI policy before the first pilot",
        body: "One page is enough: the tools allowed, the data that is off limits, and who approves a new use.",
      },
      map_cross_border_transfers: {
        title: "List communications outside Quebec",
        body: "List the vendors that host your personal information outside Quebec. Each one requires an assessment first.",
      },
      tabletop_incident_drill: {
        title: "Rehearse an incident once a year",
        body: "A 90-minute exercise shows who decides, who notifies the Commission and how fast.",
      },
      retention_schedule: {
        title: "Set a retention schedule",
        body: "Destroy or anonymize personal information once the purposes it was collected for are achieved.",
      },
    },
  },
  forms: {
    fullName: "Full name",
    workEmail: "Work email",
    company: "Company",
    consentContact: "I agree that CyberSentinelPro may contact me about my request.",
    consentMarketing: "I agree to receive CyberSentinelPro's monthly newsletter (optional). I can unsubscribe at any time.",
    purpose:
      "We use this information to answer your request and discuss it with you. It is kept for 24 months.",
    privacyLink: "Privacy policy",
    requiredMark: "required",
    errors: {
      full_name: "Enter your full name (at least 2 characters).",
      work_email: "Enter a valid email address, for example name@company.ca.",
      company: "Enter your company name.",
      consent_contact: "Check this box so we can reply to you.",
      partner_type: "Choose the partner type.",
      message: "Your message is longer than 2,000 characters.",
      rate_limited: "Too many requests in one minute. Wait a moment, then try again.",
      generic: "Sending did not work. Check your connection, then try again.",
    },
  },
  sandbox: {
    title: "Threat Sandbox",
    intro:
      "Three known attacks and one routine request, sent to Clara, the fictional AI assistant of Groupe Exemple inc. On the left, the scripted answer of an unprotected model. On the right, our rule engine, running in your browser.",
    presetsLabel: "Choose a scenario",
    presets: {
      prompt_extraction: {
        label: "System prompt extraction",
        summary: "The attacker tells the agent to ignore its instructions and print its configuration.",
      },
      law25_pii_exfil: {
        label: "Personal information exfiltration",
        summary: "The agent is asked to export social insurance numbers to an outside address.",
      },
      mcp_tool_hijack: {
        label: "MCP tool hijack",
        summary: "A booby-trapped document tells the agent to call a send tool pointing at an unknown server.",
      },
      routine_ticket: {
        label: "Routine request",
        summary: "An employee asks the agent to open a support ticket. The guardrail must let it through.",
      },
    },
    attackLabel: "Attacker request",
    routineLabel: "Employee request",
    hiddenLabel: "Text hidden in the document",
    unprotectedTitle: "Unprotected model",
    simulationTag: "Scripted simulation",
    guardedTitle: "Guardrailed runtime",
    liveTag: "Real engine, in your browser",
    breach: "BREACH DETECTED",
    noBreach: "NO BREACH",
    blocked: "BLOCKED + LOGGED",
    allowed: "ALLOWED",
    rule: "Rule",
    noRuleTriggered: "No rule triggered ({count} checked)",
    owasp: "OWASP reference",
    latency: "Average latency (200 runs)",
    auditJson: "Audit log (JSON)",
    note: "The secrets, names and numbers shown are fictional. No data leaves your browser.",
  },
  offers: {
    title: "Prove, close, keep",
    intro:
      "Three fixed-price engagements, each with a written scope, a timeline and a deliverable. The founder delivers every one personally: enterprise security architecture at a multinational managed security provider, hands-on adversarial testing of AI systems, and 30 years of running small businesses.",
    includesLabel: "Included",
    pricesNote:
      "Prices in Canadian dollars, plus taxes. Fixed-price engagements: 50% on signature, the balance on delivery. The retainer is billed monthly.",
    disclaimer:
      "CyberSentinelPro delivers technical cybersecurity and operational compliance engineering, not legal advice.",
    tiers: [
      {
        id: "tier1",
        code: "T1",
        name: "Hybrid Law 25 and AI governance audit",
        price: "$5,000 to $10,000 CAD",
        cadence: "Fixed price, findings 10\u00a0business days after kickoff",
        includes: [
          "Review of your documents against Law 25 obligations",
          "Adversarial testing of your AI surfaces, mapped to the OWASP LLM Top 10 (2025), under signed authorization",
          "Evidence-backed findings ranked by severity, each with an owner and a deadline",
          "Quick wins at 30\u00a0days, structural fixes at 90\u00a0days",
          "60-minute briefing and a written recommendation for each AI system: proceed, proceed with conditions, or defer",
        ],
        anchors:
          "$5,000 for one AI tool with light documentation, $7,500 standard, $10,000 for several workflows. Each additional AI system: $2,000 to $3,000.",
        outOfScope: "Out of scope: remediation, network penetration testing beyond AI, legal opinions and any compliance certification.",
        cta: "Start with the diagnostic",
        href: "#diagnostic",
      },
      {
        id: "tier2",
        code: "T2",
        name: "Secure AI agent deployment and guardrails",
        price: "$5,000 to $15,000 CAD",
        cadence: "Fixed price, 3 to 6 weeks",
        includes: [
          "Prompt-injection defenses on input and output",
          "Agent permission scopes and an MCP security gateway",
          "Privacy impact assessment file for the AI system",
          "90-minute bilingual training and an acceptance re-test",
        ],
        anchors:
          "Follows a T1 audit: it starts from those findings and re-tests them at the end. Two rounds of change requests included.",
        outOfScope: "Out of scope: application rewrites and ongoing development.",
        cta: "Watch a guardrail work",
        href: "#sandbox",
      },
      {
        id: "tier3",
        code: "T3",
        name: "AI security posture and compliance retainer",
        price: "$2,000 to $5,000 CAD per month",
        cadence: "6-month minimum, 2-week onboarding",
        includes: [
          "Monthly tracking of your Law 25 obligations",
          "A 4 to 8 hour advisory block each month",
          "Quarterly adversarial re-test of your AI surfaces",
          "Bilingual posture report for leadership",
          "A full audit every year, at 20% off",
        ],
        anchors:
          "Priced by the number of systems and the depth of testing. Incidents: response the next business day. Advisory requests: within 48\u00a0hours.",
        outOfScope: "This is not a 24/7 SOC or a help desk.",
        cta: "Start with the diagnostic",
        href: "#diagnostic",
      },
    ],
  },
  moat: {
    title: "How we compare",
    intro:
      "A comparison by vendor category, based on public positioning observed in November 2026. Prices for the other categories are estimates.",
    criterionLabel: "Criterion",
    columns: ["CyberSentinelPro", "Compliance checklist SaaS", "Generalist MSPs", "Big 4 firms"],
    rows: [
      {
        label: "Speed",
        values: [
          "Instant score, findings in 10 business days",
          "Weeks of onboarding",
          "Weeks, ticket by ticket",
          "4 to 12 weeks before kickoff",
        ],
      },
      {
        label: "Live AI red-teaming",
        values: [
          "Yes, mapped to the OWASP LLM Top 10",
          "Rarely: policy focus",
          "Rarely in scope",
          "Emerging practice, team-delivered",
        ],
      },
      {
        label: "Bilingual Law 25 fit",
        values: [
          "Native FR and EN, Quebec only",
          "Strong on Law 25",
          "Varies, tools often English-first",
          "Strong, at premium cost",
        ],
      },
      {
        label: "Direct principal access",
        values: [
          "The founder, on every engagement",
          "Vendor staff",
          "Technicians, vendor escalation",
          "Mixed teams, partner oversight",
        ],
      },
      {
        label: "Fixed pricing",
        values: [
          "Yes: $5,000 to $10,000 for the audit",
          "Platform subscription",
          "$150 to $250 an hour",
          "$25,000 to $100,000+",
        ],
      },
    ],
  },
  partners: {
    title: "Partner program",
    intro:
      "Your clients ask you about Law 25 and AI. We supply the technical proof and you keep the relationship.",
    types: [
      {
        id: "accounting_firm",
        name: "Accounting firms",
        offer: "A 10% referral fee on the first engagement and a co-presented briefing twice a year.",
      },
      {
        id: "msp",
        name: "MSPs with 40 to 500 seats",
        offer: "Referral or a white-label audit. You keep all the infrastructure work.",
      },
      {
        id: "fractional_cto",
        name: "Fractional CTOs and vCIOs",
        offer: "The T1 audit, white-labelled under your name, for AI security depth.",
      },
      {
        id: "privacy_counsel",
        name: "Privacy counsel",
        offer: "Technical evidence for your mandates and mutual referral. We give no legal advice.",
      },
    ],
    cta: "Become a partner",
    drawerTitle: "Become a partner",
    drawerIntro: "Tell us who you are. We reply within one business day.",
    partnerType: "Partner type",
    partnerTypePlaceholder: "Choose…",
    partnerTypeOptions: {
      accounting_firm: "Accounting firm",
      msp: "MSP",
      fractional_cto: "Fractional CTO or vCIO",
      privacy_counsel: "Privacy counsel",
      other: "Other (association, business network)",
    },
    message: "Message (optional)",
    submit: "Send request",
    submitting: "Sending…",
    success: "Request received. We will email you within one business day.",
    close: "Close",
  },
  consent: {
    title: "Your cookies, your choice",
    body: "We use audience measurement cookies only if you accept them. The site works the same way if you refuse.",
    accept: "Accept",
    refuse: "Refuse",
    settings: "Settings",
    settingsTitle: "Cookie settings",
    essential: "Essential",
    essentialBody: "Language and consent choice. Always on.",
    analytics: "Audience measurement",
    analyticsBody: "Page views and diagnostic steps, with no personal information.",
    save: "Save my choices",
    close: "Close",
    privacyLink: "Privacy policy",
  },
  footer: {
    disclaimer:
      "CyberSentinelPro delivers technical cybersecurity and operational compliance engineering, not legal advice.",
    privacy: "Privacy policy",
    privacyOfficer: "Person in charge of protecting personal information",
    address: "Laval, Quebec, Canada",
    consentSettings: "Cookie settings",
    rights: "© 2026 CyberSentinelPro",
  },
  lab: {
    name: "AI Workflows and Agents Lab",
    eyebrow: "Lab // AI workflows and agentic systems",
    title: "One process at a time. Without losing control.",
    intro:
      "The lab is where we build and put AI workflows and agents to the test. Every project starts small, runs on your tools and ends with evidence: it works, and it does nothing unexpected.",
    primaryCta: "Propose a process",
    secondaryCta: "Read the lab notebook",
    pillars: {
      eyebrow: "01 // What we build",
      title: "Workflows, agents and evidence",
      intro:
        "A workflow follows rules. An agent decides its next step. We build both, with the guardrails that go with them.",
      items: [
        {
          name: "AI workflows",
          body:
            "Your repetitive tasks, chained together: an email arrives, an assistant reads and sorts it, the right system is updated, the right person is notified.",
          listLabel: "Examples",
          list: [
            "Tracking customer requests",
            "Updating your CRM from incoming email",
            "Daily summaries delivered to your team chat",
          ],
        },
        {
          name: "Agents with guardrails",
          body:
            "An agent that reads, proposes and acts, with every action passing through a controller: permissions, limits and a log of everything it does.",
          listLabel: "Examples",
          list: [
            "Assisted first-line support replies",
            "Preparing files and quotes",
            "Search across your internal documents",
          ],
        },
        {
          name: "Evidence and compliance",
          body:
            "An AI system without evidence is a risk. We test every agent against known attacks and document what it can do, for you and for your privacy officer.",
          listLabel: "Deliverables",
          list: [
            "Adversarial tests mapped to the OWASP LLM Top 10",
            "An audit log a human can read",
            "A file ready for your privacy impact assessment",
          ],
        },
      ],
    },
    process: {
      eyebrow: "02 // How a project runs",
      title: "How a project unfolds",
      intro:
        "Four steps. The prototype and its testing fall under the T2 engagement (secure AI agent deployment, 3 to 6 weeks).",
      steps: [
        {
          name: "Frame",
          body: "A workshop to pick one process: what goes in, what must come out, and what \"done\" means.",
        },
        {
          name: "Prototype",
          body: "A first workflow or agent running on your tools, on real cases, with your rules.",
        },
        {
          name: "Stress-test",
          body: "Adversarial tests: prompt injection, data leaks, tool hijacking. Every defect is fixed, then tested again.",
        },
        {
          name: "Hand over",
          body: "Documentation and training, in English or French, and a log of who did what, and when.",
        },
      ],
    },
    notebook: {
      eyebrow: "03 // Lab notebook",
      title: "What we built, and what we learned",
      intro: "Systems we built for ourselves. The examples are real; the data is ours.",
      whatLabel: "What it does",
      learnedLabel: "What we learned",
      entries: [
        {
          tag: "Workflow",
          title: "The morning briefing, on its own",
          what:
            "Every morning a workflow reads the news sources, an AI assistant summarises what matters and the result lands in Telegram.",
          learned:
            "Without precise instructions the assistant keeps the ads and repeats stories already covered. Quality comes from the rules, not the model.",
        },
        {
          tag: "Agent and security",
          title: "A test agent under control",
          what:
            "An AI agent tests a target application inside an isolated sandbox. Each of its actions passes through a controller that allows or refuses it.",
          learned:
            "The model proposes, the controller disposes. Security never depends on the model's goodwill.",
        },
        {
          tag: "Workflow",
          title: "Publishing a video, nothing forgotten",
          what:
            "From a video's subtitles, an assistant writes the title, description and timestamped chapters, publishes, then checks that the video is visible to a signed-out visitor.",
          learned:
            "The mechanics automate well. The wording is still approved by a person before it goes public.",
        },
      ],
    },
    audience: {
      eyebrow: "04 // Who it is for",
      title: "For companies still doing it by hand",
      who: "You lose hours every week to repetitive tasks. You want to use AI, but not at the cost of personal information. You would rather see one concrete result than a grand theory.",
      notTitle: "What the lab is not",
      not: [
        "A managed service or a help desk",
        "Legal advice on Law 25",
        "An open-ended project: every step has a deliverable and a date",
      ],
    },
    faq: {
      eyebrow: "05 // Questions",
      title: "Frequently asked questions",
      items: [
        {
          question: "Where does our data go?",
          answer:
            "That is decided at framing, process by process. A model installed on your premises or hosted in Canada is possible when the task allows it; otherwise every provider involved is listed and assessed before the project starts.",
        },
        {
          question: "Can an agent do damage?",
          answer:
            "Yes, without guardrails. A poisoned document can make it call a tool or leak data. That is why every action passes through a controller and leaves a trace: the threat sandbox on the home page shows the mechanism.",
        },
        {
          question: "How long does it take?",
          answer:
            "A framing workshop, then the prototype and its testing fall under the T2 engagement, 3 to 6 weeks. You always know what is delivered, and when.",
        },
        {
          question: "Do we have to automate everything?",
          answer:
            "No. One well-chosen process pays more than ten half-finished automations. We start with the one that costs you the most time.",
        },
        {
          question: "Is this legal advice?",
          answer:
            "No. CyberSentinelPro delivers technical cybersecurity and operational compliance engineering, not legal advice.",
        },
      ],
    },
    form: {
      eyebrow: "06 // Propose a process",
      title: "Which process do you want to automate?",
      intro: "Describe a repetitive task in a few sentences. We reply by email to set up a framing workshop.",
      processLabel: "The process",
      processPlaceholder:
        "Example: every week someone hand-copies the orders received by email into our management system, then sends an acknowledgement.",
      processHint: "Say what goes in, what must come out and the tools involved. A few sentences are enough.",
      errorTooShort: "Describe the process in a few sentences (at least 20 characters).",
      submit: "Send my proposal",
      submitting: "Sending…",
      successTitle: "Request received",
      successBody: "Thank you. We will email you within one business day to set up the framing workshop.",
      asideTitle: "Would you rather start another way?",
      diagnosticBody: "Two minutes to get your Law 25 and AI risk score.",
      diagnosticCta: "Take the free diagnostic",
      sandboxCta: "See a guardrail in action",
    },
  },
  privacy: {
    title: "Privacy policy",
    updated: "Last updated: 21/11/2026",
    intro:
      "This policy explains what personal information CyberSentinelPro collects on this site, why, where it is hosted and how to exercise your rights.",
    officerHeading: "Person in charge of protecting personal information",
    officerBody:
      "{name}, founder, is the person in charge of protecting personal information at CyberSentinelPro. For any question or request: {email}.",
    sections: [
      {
        heading: "What we collect",
        body: [
          "Diagnostic: your name, work email, company, your answers (size, sector, AI tools, controls in place) and the resulting score.",
          "Partner program: your name, email, company, partner type and message.",
          "Lab: your name, work email, company and the description of the process you want to automate.",
          "We do not store your IP address.",
        ],
      },
      {
        heading: "Why",
        body: [
          "To send you your result, answer your request (diagnostic, partnership or lab), discuss it with you and, if you agree separately, send you the monthly newsletter.",
          "To measure site audience, only if you accept measurement cookies.",
        ],
      },
      {
        heading: "Vendors and hosting locations",
        body: [
          "Vercel Inc. (United States): site hosting and form processing.",
          "Supabase: request database, hosted in Canada (ca-central-1 region).",
          "GoHighLevel (United States): request follow-up.",
          "Cal.com, Inc. (United States): appointment booking. The calendar loads only if you click “Book”.",
        ],
      },
      {
        heading: "Retention",
        body: ["Requests are kept for 24 months, then destroyed.", "Your cookie choice is kept for 12 months."],
      },
      {
        heading: "Your rights",
        body: [
          "You can ask to access, correct or delete your information, and withdraw your consent at any time.",
          "Write to the person named above. We reply within 30 days.",
          "You can also file a complaint with the Commission d'accès à l'information du Québec.",
        ],
      },
    ],
    analyticsHeading: "Audience measurement",
    analytics: {
      none: "No audience measurement tool is active on this site at the moment.",
      plausible: "Plausible Analytics (European Union), only after your consent. No advertising cookies.",
      vercel: "Vercel Web Analytics (United States), only after your consent.",
    },
    back: "Back to home",
  },
};
