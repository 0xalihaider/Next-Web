import type { ComponentType } from 'react';
import { AgentDemo } from './AgentDemo';
import { AppDemo } from './AppDemo';
import { ArchitectureDemo } from './ArchitectureDemo';
import { AutomationDemo } from './AutomationDemo';

export const DEMOS: Record<string, ComponentType> = {
  'ai-agent-development': AgentDemo,
  'ai-automation': AutomationDemo,
  'web-application-development': AppDemo,
  'custom-software-development': ArchitectureDemo,
};
