import { Request, Response, Router } from 'express';
import { getInitialState, runToEnd, validateGraph } from '@agentstudio/engine';
import { HttpError } from '../index';
import { executors } from '../executors';
import { z } from 'zod';

import { graph as zodGraph } from '@agentstudio/shared';

export const runsRouter = Router();

runsRouter.post('/', async (req: Request, response: Response) => {
  const body = z
    .object({ graph: zodGraph, input: z.record(z.string(), z.unknown()).default({}) })
    .parse(req.body);

  const issues = validateGraph(body.graph);

  if (issues.length) return response.status(422).json({ error: 'invalid graph', issues });
  const finalState = await runToEnd(
    body.graph,
    getInitialState(crypto.randomUUID(), body.graph, body.input),
    executors,
  );

  // TODO: Add logger
  console.log(finalState);

  response.json(finalState);
});
