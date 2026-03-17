// filterNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const filterNodeConfig = {
  title: 'Filter',
  fields: [
    {
      name: 'condition',
      type: 'text',
      default: 'value > 10',
      label: 'Condition'
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-input'
    },
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-true',
      style: { top: '25%' }
    },
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-false',
      style: { top: '75%' }
    }
  ],
  customContent: <span>Filters data based on condition</span>
};

export const FilterNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={filterNodeConfig} />;
};