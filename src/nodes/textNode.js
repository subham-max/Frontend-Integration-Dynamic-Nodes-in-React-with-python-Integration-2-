// textNode.js

import { useState, useEffect } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './baseNode';
import { useStore } from '../store';

const textNodeConfig = {
  title: 'Text',
  autoWidth: true,
  fields: [
    {
      name: 'text',
      type: 'textarea',
      default: '',
      label: 'Text'
    }
  ],
  handles: [
    {
      type: 'source',
      position: Position.Right,
      id: '{id}-output'
    }
  ],
  getDynamicHandles: (id, fieldValues) => {
    const text = fieldValues.text || '';
    const variableRegex = /{{\s*([^}]+)\s*}}/g;  

    const seen = new Set();
    const variables = [];

    let match;
    while ((match = variableRegex.exec(text)) !== null) {
      const name = match[1].trim(); 
      if (!seen.has(name)) {
        seen.add(name);
        variables.push(name);
      }
    }

    return variables.map((varName, index) => ({
      type: 'target',
      position: Position.Left,
      id: `${id}-var-${varName}`,
      label: varName.length > 10 ? varName.substring(0, 10) + '...' : varName,
      style: { top: `${(index + 1) * 12}%` }
    }));
  },
  footerAction: (id) => {
    const { addNodeWithEdge, getNodeID, nodes } = useStore.getState();
    
    
  }
};


const VariableDisplayNode = ({ id, data }) => {
  const variableName = data.variableName;
  const parentNodeId = data.parentNodeId;
  const nodes = useStore(state => state.nodes);
  const updateNodeField = useStore(state => state.updateNodeField);
  
  
  const parentNode = nodes.find(n => n.id === parentNodeId);
  const parentText = parentNode?.data?.text || '';
  
  
  const extractVariableValue = () => {
    
    const escapedVarName = variableName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const variableRegex = new RegExp(`{{\\s*${escapedVarName}\\s*}}`, 'g');
    
    if (variableRegex.test(parentText)) {
      return variableName; 
    }
    
    return ''; 
  };

  const variableValue = extractVariableValue();

  
  useEffect(() => {
    updateNodeField(id, 'value', variableValue);
    updateNodeField(id, 'displayText', `${variableName}: ${variableValue}`);
  }, [variableValue, id, updateNodeField, variableName]);

  const variableNodeConfig = {
    title: `Variable: ${variableName}`,
    autoWidth: true,
    fields: [
      {
        name: 'displayText',
        type: 'textarea',
        default: `${variableName}: ${variableValue}`,
        label: 'Value'
      }
    ],
    handles: [
      {
        type: 'target',
        position: Position.Left,
        id: `${id}-input`,
        style: { top: '50%' }
      }
    ]
  };

  const augmentedData = {
    ...data,
    displayText: `${variableName}: ${variableValue}`,
    onFieldChange: (fieldName, value) => {
      
    }
  };

  return <BaseNode id={id} data={augmentedData} config={variableNodeConfig} />;
};


export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore(state => state.updateNodeField);
  const addNodeWithEdge = useStore(state => state.addNodeWithEdge);
  const removeNode = useStore(state => state.removeNode);
  const nodes = useStore(state => state.nodes);
  const getNodeID = useStore(state => state.getNodeID);

  
  const extractVariables = (text) => {
    const variableRegex = /{{\s*([^}]+)\s*}}/g;  
    const seen = new Set();
    const variables = [];

    let match;
    while ((match = variableRegex.exec(text)) !== null) {
      const name = match[1].trim(); 
      if (!seen.has(name)) {
        seen.add(name);
        variables.push(name);
      }
    }
    return variables;
  };

  
  const currentText = data?.text || '';

  
  const findExistingVariableNodes = () => {
    return nodes.filter(node => 
      node.type === 'variableDisplay' && node.data?.parentNodeId === id
    );
  };

  
  const createVariableNode = (variableName, index) => {
    const newNodeId = getNodeID('variableDisplay');
    const currentNode = nodes.find(n => n.id === id);
    
   
    const baseY = currentNode ? currentNode.position.y + 120 : 200;
    const position = {
      x: currentNode ? currentNode.position.x - 100 : 100, 
      y: baseY + (index * 100)
    };

    return {
      id: newNodeId,
      type: 'variableDisplay',
      position,
      data: { 
        id: newNodeId, 
        nodeType: 'variableDisplay', 
        variableName,
        parentNodeId: id,
        value: variableName,
        displayText: `${variableName}: ${variableName}`
      },
    };
  };

  useEffect(() => {
    const variables = extractVariables(currentText);
    const existingNodes = findExistingVariableNodes();
    
    const existingVariables = existingNodes.map(node => node.data?.variableName);
    
    variables.forEach((variableName, index) => {
      if (!existingVariables.includes(variableName)) {
        const newNode = createVariableNode(variableName, index);
       
        addNodeWithEdge(newNode, id, `${id}-var-${variableName}`);
      }
    });
    
    if (removeNode) {
      existingNodes.forEach(node => {
        if (!variables.includes(node.data?.variableName)) {
          removeNode(node.id);
        }
      });
    }
    
  }, [currentText, id, nodes]);

  const augmentedData = {
    ...data,
    onFieldChange: (fieldName, value) => {
      updateNodeField(id, fieldName, value);
    }
  };

  return <BaseNode id={id} data={augmentedData} config={textNodeConfig} />;
};

export const nodeTypes = {
  text: TextNode,
  variableDisplay: VariableDisplayNode,
};