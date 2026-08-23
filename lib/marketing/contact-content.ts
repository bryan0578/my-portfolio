import type { Metadata } from "next"
import type { FaqItem } from "./types"

export const contactMetadata: Metadata = {
  title: "Contact Bryan Cash | Senior Software Engineer & SAP BTP Technical Lead",
  description:
    "Contact Bryan Cash about full-time Senior Software Engineer, SAP BTP Technical Lead, SAPUI5/Fiori, enterprise frontend, and application leadership opportunities.",
}

export const contactContent = {
  h1: "Discuss a Full-Time Engineering Role",
  subtitle:
    "Recruiters, hiring managers, and engineering leaders can reach me directly about senior software engineering and SAP BTP technical lead opportunities.",
  intro: [
    "I am most interested in senior software engineering and SAP BTP technical lead roles where hands-on implementation, architecture, integration, and delivery leadership overlap.",
    "A useful first message includes the role or title, company, work arrangement or location, compensation range if available, primary technology stack, and a short description of the team or program.",
  ],
  faq: [
    {
      question: "What roles are the strongest fit?",
      answer:
        "Senior Software Engineer roles focused on SAP BTP or enterprise frontend, SAP BTP Technical Lead roles, Senior SAPUI5/Fiori positions, and application lead roles that combine hands-on engineering with technical leadership.",
    },
    {
      question: "What should a recruiter include in the first message?",
      answer:
        "Company, role or title, work arrangement and location, compensation range if available, primary technology stack, and a short description of the team or program are enough to establish fit quickly.",
    },
    {
      question: "Can I review a resume first?",
      answer:
        "Yes. The Experience section includes a recruiter-focused resume view and the current downloadable PDF, along with selected case studies that show ownership and delivery depth.",
    },
    {
      question: "Do you still consider consulting work?",
      answer:
        "Select enterprise consulting remains available, but cashbryan.com is primarily focused on full-time engineering opportunities. Client website and product work belongs with Dorsyth.",
    },
  ] satisfies FaqItem[],
}
