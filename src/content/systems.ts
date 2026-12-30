/** The kinds of system WOETECH builds to order. These are not packaged products. */
/** `services` lists what each kind draws on, so a service can appear under more than one. */
export const systemKinds = [
  {
    id: 'agents-and-automation',
    name: 'Agent and automation systems',
    summary: 'Intake, triage and handoffs handled end to end, with people on the exceptions.',
    parts: ['An agent or workflow for one defined job', 'Approval and exception screens', 'Run logs and monitoring', 'Connections to the systems you already use'],
    example: 'Invoice intake, support triage, order entry from email.',
    services: ['ai-agent-development', 'ai-automation', 'business-process-automation', 'ai-integrations'],
  },
  {
    id: 'internal-software',
    name: 'Internal software and portals',
    summary: 'The system your team or customers work in, built around your own records.',
    parts: ['A data model that matches the business', 'Role-based access', 'Change history', 'Screens for desktop and phone'],
    example: 'Job scheduling, claims handling, a partner or customer portal.',
    services: ['custom-software-development', 'web-application-development', 'technical-consulting'],
  },
  {
    id: 'saas-products',
    name: 'SaaS products',
    summary: 'Your product idea, engineered for paying customers and many tenants.',
    parts: ['Tenant isolation', 'Sign-in, roles and admin', 'Billing through a payment provider', 'Error and usage monitoring'],
    example: 'A vertical tool you sell to businesses like your own.',
    services: ['saas-development', 'web-application-development', 'ai-integrations'],
  },
] as const;
