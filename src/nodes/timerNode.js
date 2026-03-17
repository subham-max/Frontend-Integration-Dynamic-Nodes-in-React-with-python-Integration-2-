// timerNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const timerNodeConfig = {
  title: 'Timer',
  fields: [
    {
      name: 'delay',
      type: 'number',
      default: 1000,
      label: 'Delay (ms)'
    }
  ],
  handles: [
    {
      type: 'target',
      position: Position.Left,
      id: '{id}-trigger'
    },
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-output'
    }
  ],
  customContent: <span>Delays execution by specified time</span>
};

export const TimerNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={timerNodeConfig} />;
};