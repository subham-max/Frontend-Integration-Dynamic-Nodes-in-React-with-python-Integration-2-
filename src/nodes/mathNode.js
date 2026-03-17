// mathNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const mathNodeConfig = {
  title: 'Math',
  fields: [
    {
      name: 'operation',
      type: 'select',
      default: 'add',
      options: ['add', 'subtract', 'multiply', 'divide'],
      label: 'Operation'
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-input1',
      style: { top: '25%' }
    },
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-input2',
      style: { top: '75%' }
    },
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-output'
    }
  ],
  customContent: <span>Performs math operations</span>
};

export const MathNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={mathNodeConfig} />;
};