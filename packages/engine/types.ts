import type { Graph, Node, Edge, NodeType, NodeData } from '@agentstudio/shared';
export type { Graph, Node, Edge, NodeType, NodeData };

export type RunStatus = 'running' | 'completed' | 'failed';

export type RunState = {
  runId: string;
  runStatus: RunStatus;
  stepCount: number;
  inputData: Record<string, unknown>;
  outputData: Record<string, unknown>;
  executedNodesEdges: Record<string, string[]>;
  nodesToExecute: string[];
  error?: string;
};

export type ExecutionResult = { output: unknown };

export type ExecutionContext = {
  runId: string;
  step: number;
  state: RunState;
};

export type Executor = (node: Node, context: ExecutionContext) => Promise<ExecutionResult>;

export type ExecutorMap = Record<NodeType, Executor>;
