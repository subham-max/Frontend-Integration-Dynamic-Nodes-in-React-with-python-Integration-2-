// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const llmNodeConfig = {
  title: 'LLM',
  fields: [],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-system',
      style: { top: `${100/3}%` }
    },
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-prompt',
      style: { top: `${200/3}%` }
    },
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-response'
    }
  ],
  customContent: <span>This is a LLM.</span>
};

export const LLMNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={llmNodeConfig} />;
};
