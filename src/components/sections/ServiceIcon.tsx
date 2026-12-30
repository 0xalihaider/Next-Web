import { AppWindow, Automation, Bot, Code, Compass, Globe, Webhook, Workflow, type IconComponent } from '@ds/icons';

/** One symbol per service, the same wherever that service is named as a choice. */
const ICONS: Record<string, IconComponent> = {
  'ai-agent-development': Bot,
  'ai-automation': Automation,
  'web-application-development': AppWindow,
  'custom-software-development': Code,
  'business-process-automation': Workflow,
  'ai-integrations': Webhook,
  'saas-development': Globe,
  'technical-consulting': Compass,
};

export function ServiceIcon({ slug }: { slug: string }) {
  const Icon = ICONS[slug];
  return Icon ? <Icon /> : null;
}
