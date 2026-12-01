import { z } from 'zod';

const common = { label: z.string().min(1) };

export const startData = z.object({
  ...common,
  inputFields: z
    .array(
      z.object({
        name: z.string().min(1),
        type: z.enum(['string', 'number', 'boolean']),
      }),
    )
    .default([{ name: 'topic', type: 'string' }]),
});

export const llmData = z.object({
  ...common,
  system: z.string().default('You are a helpful assistant.'),
  prompt: z.string().min(1),
});

export const endData = z.object({
  ...common,
  output: z.string().default('{{nodes}}'),
});

const position = z.object({ x: z.number(), y: z.number() });

const base = { id: z.string().min(1), position };

export const graphNode = z.discriminatedUnion('type', [
  z.object({ ...base, type: z.literal('start'), data: startData }),
  z.object({ ...base, type: z.literal('llm'), data: llmData }),
  z.object({ ...base, type: z.literal('end'), data: endData }),
]);

export type GraphNode = z.infer<typeof graphNode>;
export type NodeType = GraphNode['type'];

export const graphEdge = z.object({
  id: z.string(),
  sourceNodeId: z.string(),
  targetNodeId: z.string(),
  sourceHandle: z.string().nullish(),
});

export type GraphEdge = z.infer<typeof graphEdge>;

export const graph = z.object({
  nodes: z.array(graphNode),
  edges: z.array(graphEdge),
});

export type Graph = z.infer<typeof graph>;
