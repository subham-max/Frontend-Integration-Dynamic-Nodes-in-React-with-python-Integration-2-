// outputNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const outputNodeConfig = {
  title: 'Output',
  fields: [
    {
      name: 'outputName',
      type: 'text',
      default: (id) => id.replace('customOutput-', 'output_'),
      label: 'Name'
    },
    {
      name: 'outputType',
      type: 'select',
      default: 'Text',
      options: ['Text', 'Image'],
      label: 'Type'
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-value'
    }
  ]
};

export const OutputNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={outputNodeConfig} />;
};
