import type { Graph } from '@agentstudio/shared';

export interface ValidationIssue {
  nodeId?: string;
  message: string;
}

export function validateGraph(graph: Graph): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  const ids = new Set(graph.nodes.map(({ id }) => id));

  const starts = graph.nodes.filter(({ type }) => type === 'start');

  if (starts.length !== 1)
    issues.push({ message: `Need only one start node, found ${starts.length}` });
  const hasEndNode = graph.nodes.some(({ type }) => type === 'end');
  if (!hasEndNode) issues.push({ message: 'Need at least one end node' });

  for (const edge of graph.edges) {
    if (!ids.has(edge.sourceNodeId) || !ids.has(edge.targetNodeId))
      issues.push({ message: `Edge ${edge.id} points to a missing node` });

    if (starts.length === 1) {
      const seen = new Set([starts[0].id]);

      const queue = [starts[0].id];

      while (queue.length) {
        const id = queue.shift()!;

        for (const edge of graph.edges) {
          if (edge.sourceNodeId === id && !seen.has(edge.targetNodeId)) {
            seen.add(edge.targetNodeId);
            queue.push(edge.targetNodeId);
          }
        }

        for (const node of graph.nodes) {
          if (!seen.has(node.id)) {
            issues.push({ nodeId: node.id, message: 'Not reachable from start' });
          }
        }
      }
    }
  }

  // Should not refrerence unknown nodes
  for (const n of graph.nodes) {
    for (const ref of JSON.stringify(n.data).matchAll(/\{\{\s*nodes\.(\w+)/g)) {
      if (!ids.has(ref[1]))
        issues.push({ nodeId: n.id, message: `References unknown node "${ref[1]}"` });
    }
  }

  return issues;
}
