import type { Diagram as Spec, DiagramNode, NodeKind } from '@/content/types';
import './diagram.css';

const KIND: Record<NodeKind, string> = {
  event: 'Trigger',
  system: 'System',
  agent: 'AI step',
  rule: 'Rule',
  person: 'A person',
  access: 'Access check',
  data: 'Data',
  app: 'Interface',
};

/** Only a person's step is coral; everything software does is ink. */
function Node({ node }: { node: DiagramNode }) {
  return (
    <div className="dg-node" data-kind={node.kind}>
      <span className="dg-node__kind">{KIND[node.kind]}</span>
      <span className="dg-node__title">{node.title}</span>
      {node.detail && <span className="dg-node__detail">{node.detail}</span>}
    </div>
  );
}

function Body({ spec }: { spec: Spec }) {
  switch (spec.type) {
    case 'flow':
      return (
        <ol className="dg-flow" role="list">
          {spec.columns.map((column, i) => (
            <li key={column[0].title} className="dg-col" data-live={i === spec.live + 1 || undefined}>
              {column.map((n) => <Node key={n.title} node={n} />)}
            </li>
          ))}
        </ol>
      );
    case 'layers':
      return (
        <ol className="dg-layers" role="list">
          {spec.layers.map((layer, i) => (
            <li key={layer.name} className="dg-layer" data-live={i === spec.live + 1 || undefined}>
              <span className="dg-layer__name">{layer.name}</span>
              <div className="dg-layer__nodes">
                {layer.nodes.map((n) => <Node key={n.title} node={n} />)}
              </div>
            </li>
          ))}
        </ol>
      );
    case 'compare':
      return (
        <div className="dg-compare">
          <div className="dg-compare__before">
            <p className="dg-compare__title">{spec.before.title}</p>
            <ol role="list">
              {spec.before.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </div>
          <div className="dg-compare__after">
            <p className="dg-compare__title">{spec.after.title}</p>
            <ol role="list">
              {spec.after.steps.map((n) => <li key={n.title}><Node node={n} /></li>)}
            </ol>
          </div>
        </div>
      );
    case 'cycle':
      return (
        <div className="dg-cycle">
          <ol role="list">
            {spec.steps.map((n) => <li key={n.title}><Node node={n} /></li>)}
          </ol>
          <p className="dg-cycle__return">{spec.returnLabel}</p>
        </div>
      );
  }
}

/** Server-rendered diagrams: real text, no client JavaScript, vertical on small screens. */
export function Diagram({ spec }: { spec: Spec }) {
  return (
    <figure className="dg" aria-label={spec.label}>
      <div className="dg__canvas">
        <Body spec={spec} />
      </div>
      <figcaption>{spec.caption}</figcaption>
    </figure>
  );
}
