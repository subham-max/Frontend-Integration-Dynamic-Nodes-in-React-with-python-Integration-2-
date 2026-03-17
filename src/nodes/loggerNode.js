// loggerNode.js

import { Position } from 'reactflow';
import { BaseNode } from './baseNode';

const loggerNodeConfig = {
  title: 'Logger',
  fields: [
    {
      name: 'level',
      type: 'select',
      default: 'info',
      options: ['debug', 'info', 'warn', 'error'],
      label: 'Log Level'
    },
    {
      name: 'message',
      type: 'text',
      default: 'Log message',
      label: 'Message'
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
      id: '{id}-output'
    }
  ],
  customContent: <span>Logs messages to console</span>
};

export const LoggerNode = ({ id, data }) => {
  return <BaseNode id={id} data={data} config={loggerNodeConfig} />;
};