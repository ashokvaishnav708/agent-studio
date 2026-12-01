import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Node, Edge, XYPosition } from '@vue-flow/core';
import type { Graph as StudioGraph, NodeType, NodeData } from '@agentstudio/shared';
import { validateGraph } from '@agentstudio/engine';

const defaults: Record<NodeType, NodeData> = {
  start: { label: 'Start', inputFields: [] },
  llm: { label: 'LLM', prompt: '{{input.topic}}', system: '' },
  end: { label: 'End', output: '{{nodes}}' },
};

export const useGraphStore = defineStore('graph', () => {
  const nodes = ref<Node[]>([]);
  const edges = ref<Edge[]>([]);
  const selectedId = ref<string | null>(null);
  const selected = computed(() => nodes.value.find(({ id }) => id === selectedId.value) ?? null);

  const issues = computed(() => validateGraph(toGraph()));

  function uniqueId(type: NodeType) {
    let i = 1;
    while (nodes.value.some(({ id }) => id === `${type}_${i}`)) i++;
    return `${type}_${i}`;
  }

  function addNode(type: NodeType, position: XYPosition) {
    nodes.value.push({ id: uniqueId(type), type, position, data: structuredClone(defaults[type]) });
  }

  function toGraph(): StudioGraph {
    return {
      nodes: nodes.value.map(({ id, type, position, data }) => ({ id, type, position, data })),
      edges: edges.value.map(({ id, source, target, sourceHandle }) => ({
        id,
        sourceNodeId: source,
        targetNodeId: target,
        sourceHandle,
      })),
    };
  }

  return { nodes, edges, selected, selectedId, issues, addNode, toGraph };
});
