// numberNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const numberNodeConfig = {
  title: 'Number',
  fields: [
    {
      name: 'value',
      type: 'number',
      default: 0,
      label: 'Value'
    }
  ],
  handles: [
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-output'
    }
  ]
};

export const NumberNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={numberNodeConfig} />;
};