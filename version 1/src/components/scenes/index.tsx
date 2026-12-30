import type { ComponentType } from 'react';
import { AutomationScene } from './AutomationScene';
import { ConsultingScene } from './ConsultingScene';
import { IntegrationScene } from './IntegrationScene';
import { ProcessScene } from './ProcessScene';
import { SaasScene } from './SaasScene';
import { SoftwareScene } from './SoftwareScene';

export const SCENES: Record<string, ComponentType> = {
  'ai-automation': AutomationScene,
  'custom-software-development': SoftwareScene,
  'business-process-automation': ProcessScene,
  'ai-integrations': IntegrationScene,
  'saas-development': SaasScene,
  'technical-consulting': ConsultingScene,
};

export function ServiceScene({ slug }: { slug: string }) {
  const Component = SCENES[slug];
  return Component ? <Component /> : null;
}
