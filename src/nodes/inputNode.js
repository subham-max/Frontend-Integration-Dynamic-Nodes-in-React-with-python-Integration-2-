// inputNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const inputNodeConfig = {
  title: 'Input',
  fields: [
    {
      name: 'inputName',
      type: 'text',
      default: (id) => id.replace('customInput-', 'input_'),
      label: 'Name'
    },
    {
      name: 'inputType',
      type: 'select',
      default: 'Text',
      options: ['Text', 'File'],
      label: 'Type'
    }
  ],
  handles: [
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-value'
    }
  ]
};

export const InputNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={inputNodeConfig} />;
};
