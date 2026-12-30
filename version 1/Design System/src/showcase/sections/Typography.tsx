import { DsSection, Specimen, Sub } from '../Specimen';

const roles = [
  ['display-2xl', '46–112px', 'Display 500 · 0.95 · −0.035em', 'Built to run.'],
  ['display-xl', '40–80px', 'Display 500 · 0.98 · −0.032em', 'Agents that stop and ask.'],
  ['display-lg', '32–56px', 'Display 500 · 1.03 · −0.026em', 'Work that moves itself.'],
  ['h1', '32–44px', 'Display 500 · 1.08', 'Invoice reconciliation agent'],
  ['h2', '26–34px', 'Display 500 · 1.12', 'How a run is approved'],
  ['h3', '24px', 'Display 500 · 1.2', 'Connect your CRM'],
  ['h4', '20px', 'Display 500 · 1.25', 'Execution history'],
  ['h5', '18px', 'Display 500 · 1.3', 'Tool permissions'],
  ['h6', '16px', 'Display 600 · 1.4', 'Retry policy'],
  ['body-lg', '18–21px', 'Text 400 · 1.5', 'We design, build and operate the software your operations depend on.'],
  ['body', '17px', 'Text 400 · 1.55', 'The agent reads each inbound order, checks stock in the ERP, and drafts a confirmation for review.'],
  ['body-sm', '15px', 'Text 400 · 1.5', 'Runs are retried twice with backoff before a person is notified.'],
  ['label', '15px', 'Text 500 · 1.4', 'Workspace name'],
  ['caption', '13px', 'Text 400 · 1.45', 'Last synced 4 minutes ago'],
  ['meta', '13px', 'Text 500 · tabular', 'RUN-20481 · 2.4s'],
  ['code', '13px', 'System mono 400 · 1.65', 'await agent.run({ input })'],
] as const;

export function TypographySection() {
  return (
    <DsSection id="typography" title="Typography" intro="Funnel Display speaks, Funnel Sans explains. Both are cut from the same skeleton, and the display cut’s notched joints echo the monogram’s shoulders. Monospace is for source code only.">
      <Sub title="Type roles" intro="Display and h1–h2 scale fluidly between 360px and 1440px viewports. Everything else is fixed so product UI stays predictable.">
        <div>
          {roles.map(([role, size, spec, sample]) => (
            <div key={role} className="ds-type-row">
              <div className="ds-type-row__meta"><b>{role}</b><span>{size}</span><span>{spec}</span></div>
              <p className={`wt-type-${role}`} style={role === 'body-lg' || role === 'body' ? { maxWidth: '60ch' } : undefined}>{sample}</p>
            </div>
          ))}
        </div>
      </Sub>
      <Sub title="Weights" intro="Hierarchy comes from size and space. Medium (500) for headings and controls, regular for reading, semibold only for the smallest headings.">
        <Specimen stack note="Self-hosted variable font: about 17 KB for each family, Latin subset">
          {[400, 500, 600].map((w) => <p key={w} style={{ fontWeight: w, fontSize: 'var(--wt-font-size-28)', letterSpacing: '-0.02em' }}>{w} · Automation, engineered.</p>)}
        </Specimen>
      </Sub>
      <Sub title="Measure and rhythm" intro="Body copy runs 45–75 characters per line (max 68ch). Headings use balanced wrapping; paragraphs use pretty wrapping to avoid orphans.">
        <Specimen stack>
          <p className="wt-measure">WOETECH builds AI agents, workflow automation and custom software for operations teams. We start with the process as it runs today, measure where time is lost, and automate the steps where a system is more reliable than a person, keeping people in charge of the decisions that need judgement.</p>
        </Specimen>
      </Sub>
    </DsSection>
  );
}
