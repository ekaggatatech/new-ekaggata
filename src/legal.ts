// Legal pages shown at #/privacy and #/terms. Source: Ekaggata-Privacy-Policy.docx.
export type LegalBlock = string | { items: { label?: string; text: string }[] };

export type LegalDocument = {
  slug: "privacy" | "terms";
  title: string;
  // Company name, website and the opening paragraph(s).
  intro: string[];
  sections: { heading: string; blocks: LegalBlock[] }[];
};

export const legalEffectiveDate = "21 December 2026";

export const privacyPolicy: LegalDocument = {
  slug: "privacy",
  title: "Privacy Policy",
  intro: [
    "Ekaggata Technologies and Consultancy Services Pvt. Ltd.",
    "Website: https://ekaggata.com/",
    "Ekaggata Technologies and Consultancy Services Pvt. Ltd. (“Ekaggata”, “we”, “us” or “our”) respects your privacy. This Privacy Policy explains how we collect, use, disclose, retain and protect personal information when you visit ekaggata.com, contact us, subscribe to communications, apply for a position or engage with us through the website."
  ],
  sections: [
    {
      "heading": "Scope of this policy",
      "blocks": [
        "This policy applies to website visitors, prospective clients, business contacts, job applicants and other individuals who interact with Ekaggata through its website. We provide technology and IT consulting, financial services technology, software engineering, analytics, staffing, corporate training and digital marketing services.",
        "Where we process personal information on behalf of a client under a service agreement, we act according to the client’s authorised instructions and applicable law. Separate client agreements, employee notices and product-specific privacy notices may apply to software platforms, hosted products and other services."
      ]
    },
    {
      "heading": "Personal information we collect",
      "blocks": [
        {
          "items": [
            {
              "label": "Contact and business information",
              "text": "Name, email address, telephone number, job title, employer or organisation, location, enquiry details and correspondence you provide."
            },
            {
              "label": "Recruitment information",
              "text": "Name, contact details, résumé or CV, preferred role, skills, qualifications, employment history and other information you choose to include in an application."
            },
            {
              "label": "Training and business engagement",
              "text": "Registration details, professional information, event preferences, service requirements and related communications, where relevant."
            },
            {
              "label": "Technical and usage information",
              "text": "IP address, browser and device information, pages visited, referral sources, session information and cookie identifiers, where collected."
            }
          ]
        },
        "We generally obtain information directly from you or through your interactions with our website. We may also receive relevant business or recruitment information from authorised recruiters, professional networks, referrals or public professional sources. We do not ask website visitors to submit passwords, banking information, medical records or other sensitive information through general enquiries or résumé forms. Where such information is necessary for a defined lawful purpose, we will provide appropriate notice and obtain permission where required."
      ]
    },
    {
      "heading": "How we use personal information",
      "blocks": [
        "We use relevant personal information for the following purposes:",
        {
          "items": [
            {
              "label": "Business enquiries and service delivery",
              "text": "Responding to requests, arranging consultations or demonstrations, evaluating requirements, preparing proposals and coordinating agreed services."
            },
            {
              "label": "Recruitment and staffing",
              "text": "Evaluating applications, contacting candidates, arranging interviews and, where appropriate and permitted, presenting candidate profiles to prospective client employers."
            },
            {
              "label": "Communications and training",
              "text": "Sending requested updates, responding to support requests, administering events and training, and sending marketing or newsletters where permitted."
            },
            {
              "label": "Website management",
              "text": "Operating, maintaining, troubleshooting and improving the website, monitoring usage and protecting against abuse or security incidents."
            },
            {
              "label": "Legal and administrative purposes",
              "text": "Meeting legal obligations, maintaining necessary records, managing disputes and protecting legitimate rights and interests."
            }
          ]
        },
        "We process information for the stated purposes using consent or another lawful basis permitted by applicable law. Where consent is required, you may withdraw it through the contact channels below; withdrawal does not invalidate earlier lawful processing. If you decline information necessary for a request, we may be unable to fulfil that request."
      ]
    },
    {
      "heading": "Cookies and similar technologies",
      "blocks": [
        "The website may use cookies or similar technologies to support essential functionality, remember preferences, measure website traffic and, where enabled, support marketing. Essential technologies help the website function; optional analytics and advertising technologies will be used in accordance with applicable consent requirements.",
        "You can manage cookies through your browser settings and any cookie preference controls provided on the website. Blocking certain cookies may affect website functionality. Third-party analytics, social media or embedded content may use their own technologies and privacy notices."
      ]
    },
    {
      "heading": "Sharing and disclosure",
      "blocks": [
        "We may disclose relevant information to authorised personnel, affiliated entities, hosting and IT support providers, communication and analytics providers, recruitment partners, prospective clients in connection with staffing opportunities, and professional advisers when necessary for the purposes above. We may also disclose information when legally required, to protect rights or safety, or in connection with a lawful business restructuring.",
        "We seek to limit disclosure to what is necessary and apply appropriate confidentiality and data protection safeguards. Where law requires permission for disclosure, we obtain it unless a lawful exception applies. We do not sell personal information as a business activity."
      ]
    },
    {
      "heading": "International transfers",
      "blocks": [
        "Ekaggata has operations and business contacts in India and Australia. Personal information may be accessed, stored or processed in India, Australia or other countries where authorised clients and service providers operate. Where a transfer is made, we take appropriate steps to comply with applicable transfer restrictions and protect the information through contractual, organisational or other legally recognised safeguards."
      ]
    },
    {
      "heading": "Data retention and security",
      "blocks": [
        "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, meet legitimate recordkeeping needs or comply with applicable legal and contractual requirements. Retention may vary by record type and purpose. When information is no longer needed, we take appropriate steps to delete it or de-identify it, subject to lawful retention requirements.",
        "We use reasonable technical and organisational safeguards designed to protect personal information from unauthorised access, disclosure, alteration, loss or misuse. Access is restricted according to business need. No internet transmission or storage system can be guaranteed to be completely secure. We will respond to security incidents and provide notifications where required by applicable law."
      ]
    },
    {
      "heading": "Your privacy rights and choices",
      "blocks": [
        "Depending on the law applicable to your circumstances, you may request access to information about the personal data we hold about you and its processing; request correction, completion, updating or deletion; withdraw consent; object to or restrict certain processing; and nominate another individual to exercise applicable rights on your behalf in legally recognised circumstances.",
        "You may unsubscribe from marketing emails using the unsubscribe option where provided, or by contacting us. Transactional, recruitment or service-related communications may continue when necessary. You may contact us to exercise your rights or raise a privacy concern. We may reasonably verify your identity before fulfilling a request and may refuse or limit a request only where permitted by law."
      ]
    },
    {
      "heading": "Children’s privacy",
      "blocks": [
        "Our corporate website and recruitment facilities are intended for professional and business audiences and are not directed at children. We do not knowingly collect children’s personal information through the website without any permission required by law. If you believe a child has submitted information improperly, contact us so we can take appropriate action."
      ]
    },
    {
      "heading": "Third-party websites and services",
      "blocks": [
        "Our website may link to third-party websites, social networks, partners or separately operated software products. This policy does not govern their independent processing. Please review their respective privacy policies before submitting information to them."
      ]
    },
    {
      "heading": "Applicable privacy laws and complaints",
      "blocks": [
        "We handle personal information under privacy and data protection requirements applicable to the relevant processing, including India’s Information Technology Act, 2000 and applicable rules, and the Digital Personal Data Protection Act, 2023 and related rules as their relevant provisions come into force. Where applicable to our Australian activities, we also observe the Privacy Act 1988 and Australian Privacy Principles.",
        "Please contact our designated Grievance Officer if you have concerns about the handling of your information. We will acknowledge and address your complaint within the applicable legal timeframe, including within one month where required by Indian law. If you are dissatisfied with our response, you may approach the relevant competent authority, including the Office of the Australian Information Commissioner (oaic.gov.au) where applicable."
      ]
    },
    {
      "heading": "Changes to this policy",
      "blocks": [
        "We may update this policy to reflect changes in our website, practices or legal obligations. The revised policy will be published on this page with its effective date. Where legally required, we will provide additional notice or seek fresh consent."
      ]
    },
    {
      "heading": "Contact us",
      "blocks": [
        "Ekaggata Technologies and Consultancy Services Pvt. Ltd.",
        "Email: support@ekaggata.com",
        "Telephone: +91 98867 59219",
        "India corporate office: 91 Springboard, 5th Floor, Trifecta Adatto, 21 ITPL Main Road, Garudachar Palya, Mahadevapura, Bengaluru, Karnataka 560048, India.",
        "Australia office: Suite 70, Shop 59, 7–45 Redland Bay Road, Capalaba, QLD 4157, Australia."
      ]
    }
  ],
};

export const termsAndConditions: LegalDocument = {
  slug: "terms",
  title: "Terms & Conditions",
  intro: [
    "Ekaggata Technologies and Consultancy Services Pvt. Ltd.",
    "Website: https://ekaggata.com/",
    "These Terms and Conditions (“Terms”) govern your access to and use of https://ekaggata.com/ (“Website”), operated by Ekaggata Technologies and Consultancy Services Pvt. Ltd. (“Ekaggata”, “we”, “us” or “our”). By using the Website, you agree to these Terms to the extent applicable. If you do not agree, please discontinue using the Website."
  ],
  sections: [
    {
      "heading": "Purpose and scope",
      "blocks": [
        "The Website provides information about Ekaggata, its technology and consultancy services, banking and capital markets expertise, software engineering, data and analytics, staffing, training, digital marketing, career opportunities and products. It also enables visitors to contact us and submit relevant business or recruitment enquiries.",
        "These Terms regulate the public Website and are not a substitute for the separate agreements that govern paid services, staffing arrangements, software subscriptions, training programmes or other commercial engagements. Where a separately executed agreement applies, its terms prevail for the matters it expressly governs."
      ]
    },
    {
      "heading": "Eligibility and acceptable use",
      "blocks": [
        "You may use the Website for lawful personal or business purposes. If you act on behalf of an organisation, you must be authorised to represent it. You agree not to:",
        {
          "items": [
            {
              "label": "Misuse the Website",
              "text": "Attempt unauthorised access, introduce malicious code, circumvent security controls or disrupt the Website or connected systems."
            },
            {
              "label": "Misrepresent information",
              "text": "Impersonate another person, submit false or misleading information, or make fraudulent enquiries or applications."
            },
            {
              "label": "Infringe rights",
              "text": "Upload, reproduce or distribute content that infringes intellectual property, confidentiality, privacy or other rights."
            },
            {
              "label": "Exploit site functionality",
              "text": "Use automated collection, scraping, spam, bulk messaging or other activity that interferes with normal use of the Website or breaches applicable law."
            }
          ]
        }
      ]
    },
    {
      "heading": "Service enquiries, proposals and contracts",
      "blocks": [
        "Information about services, capabilities, products or delivery models is provided for general business information. A website enquiry, discussion, brochure or indicative quotation does not by itself create a binding obligation to supply or purchase services.",
        "Commercial scope, fees, applicable taxes, deliverables, acceptance criteria, intellectual property, confidentiality, payment dates, cancellation, refunds, warranties, data processing, service levels and liability will be governed by the applicable quotation, statement of work, master services agreement, subscription agreement or other agreed written terms. We may assess requirements before confirming availability or accepting an engagement."
      ]
    },
    {
      "heading": "Recruitment and job applications",
      "blocks": [
        "Candidates must ensure information submitted through the Website, including résumés, qualifications, experience and contact details, is accurate and lawfully provided. Submission of an application does not guarantee an interview, placement, employment or engagement by Ekaggata or its clients.",
        "Recruitment decisions are subject to business requirements, eligibility, assessment, verification and any applicable employment or staffing arrangements. Any offer of employment or assignment will be governed by its own written terms. We handle applicant information in accordance with our Privacy Policy."
      ]
    },
    {
      "heading": "Intellectual property and permitted use",
      "blocks": [
        "Unless otherwise stated, Website content, including text, graphics, photographs, design, logos, articles, downloadable materials, software elements and branding, is owned by or licensed to Ekaggata and protected by applicable intellectual property laws.",
        "You may view and use the Website for legitimate informational purposes. Except where expressly permitted by law or written permission, you must not copy, republish, modify, commercially exploit, redistribute or create derivative works from its protected content. Client, partner and technology-provider names and trademarks belong to their respective owners; their appearance does not grant you rights to use them."
      ]
    },
    {
      "heading": "Information you submit",
      "blocks": [
        "When you submit information or materials through the Website, you confirm that you are entitled to provide them and that they do not violate another person’s rights. You authorise us to use the materials to assess and respond to the relevant enquiry, application or request, subject to applicable privacy law and our Privacy Policy.",
        "Please do not submit confidential client materials, credentials, proprietary source code, sensitive personal data or third-party intellectual property through public Website forms unless specifically requested through an authorised and secure channel. Separate confidentiality commitments may be established for business engagements."
      ]
    },
    {
      "heading": "General information and disclaimers",
      "blocks": [
        "We seek to provide accurate and current Website content. However, service descriptions, industry insights, articles, case examples, technology information and other materials may be incomplete, illustrative or subject to change.",
        "Content relating to banking, capital markets, investment banking, risk, regulatory matters, technology or business transformation is provided for general informational purposes. It is not personalised investment, financial, legal, tax or regulatory advice. You should obtain appropriate professional guidance and assess the suitability of any solution for your organisation before relying on it.",
        "Unless expressly agreed in writing, the Website and its general information are provided on an as-available basis. To the extent permitted by law, we do not guarantee uninterrupted availability, error-free operation, or fitness of general Website information for a particular purpose."
      ]
    },
    {
      "heading": "Third-party websites and products",
      "blocks": [
        "The Website may contain links to third-party websites, social media platforms, technology partners and separately operated products. These links are provided for convenience or information. Their functionality, content, privacy practices and terms are managed by the relevant providers. A link does not necessarily constitute an endorsement.",
        "Access to Ekaggata products, portals or software services, where available, may require registration and acceptance of separate product terms and privacy notices. Product pricing, availability, billing, subscriptions, data handling and support will be governed by those applicable terms."
      ]
    },
    {
      "heading": "Privacy and electronic communications",
      "blocks": [
        "Processing of personal information submitted through the Website is described in our Privacy Policy. By contacting us electronically, you understand that we may respond using the details you supply. Marketing communications are subject to applicable consent requirements and your available communication preferences."
      ]
    },
    {
      "heading": "Limitation of liability and legal rights",
      "blocks": [
        "To the extent permitted by applicable law, Ekaggata is not responsible for indirect, incidental or consequential losses arising solely from use of, or inability to use, the public Website, or reliance on general Website information. We are not responsible for third-party content or services beyond our reasonable control.",
        "Nothing in these Terms excludes, restricts or modifies liability or rights that cannot lawfully be excluded, restricted or modified, including applicable statutory consumer guarantees and remedies under Australian Consumer Law, where relevant. Liability for contracted services is governed by the relevant agreement, subject to mandatory law."
      ]
    },
    {
      "heading": "Website availability and access restrictions",
      "blocks": [
        "We may update, suspend or discontinue all or part of the Website for maintenance, security, operational or legal reasons. We may take proportionate steps to restrict access where we reasonably identify unlawful activity, security risks or material breaches of these Terms. This does not affect rights under any separate agreement or mandatory law."
      ]
    },
    {
      "heading": "Governing law and dispute resolution",
      "blocks": [
        "These Website Terms are governed by the laws of India, subject to mandatory laws and protections that apply in the user’s jurisdiction. If a concern arises, please contact us first so that we may attempt to resolve it. Subject to any mandatory jurisdictional rights and any applicable separate agreement, disputes relating to these Website Terms may be brought before the competent courts in India.",
        "If any provision is found unenforceable, the remaining provisions will continue to apply to the extent permitted by law. A delay in enforcing a provision does not constitute a waiver of our rights."
      ]
    },
    {
      "heading": "Changes to these Terms",
      "blocks": [
        "We may revise these Terms when necessary to reflect changes in the Website, business practices or applicable law. The current version will be published on this page with its effective date. Changes will apply prospectively to Website use, subject to applicable law and any notice requirements."
      ]
    },
    {
      "heading": "Contact information",
      "blocks": [
        "Ekaggata Technologies and Consultancy Services Pvt. Ltd.",
        "Website: https://ekaggata.com/",
        "Email: support@ekaggata.com",
        "Telephone: +91 98867 59219",
        "India corporate office: 91 Springboard, 5th Floor, Trifecta Adatto, 21 ITPL Main Road, Garudachar Palya, Mahadevapura, Bengaluru, Karnataka 560048, India.",
        "Australia office: Suite 70, Shop 59, 7–45 Redland Bay Road, Capalaba, QLD 4157, Australia."
      ]
    }
  ],
};
