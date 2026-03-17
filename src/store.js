// store.js (updated with removeNode)

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {}, // Initialize nodeIDs
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    removeNode: (nodeId) => {
        set({
            nodes: get().nodes.filter(node => node.id !== nodeId),
            edges: get().edges.filter(edge => 
                edge.source !== nodeId && edge.target !== nodeId
            )
        });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set({
        edges: addEdge({
            ...connection, 
            type: 'smoothstep', 
            animated: true, 
            markerEnd: {
                type: MarkerType.Arrow, 
                height: '20px', 
                width: '20px',
                color: '#9333ea'
            },
            style: { stroke: '#9333ea', strokeWidth: 2 }
        }, get().edges),
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            return { ...node, data: { ...node.data, [fieldName]: fieldValue } };
          }
          return node;
        }),
      });
    },
    addNodeWithEdge: (newNode, sourceId, sourceHandle) => {
        set({
            nodes: [...get().nodes, newNode],
            edges: [...get().edges, {
                id: `e-${sourceId}-${newNode.id}`,
                source: sourceId,
                target: newNode.id,
                sourceHandle: sourceHandle,
                targetHandle: `${newNode.id}-input`,
                type: 'smoothstep',
                animated: true,
                markerEnd: { 
                    type: MarkerType.Arrow, 
                    height: 20, 
                    width: 20, 
                    color: '#9333ea' 
                },
                style: { stroke: '#9333ea', strokeWidth: 2 }
            }]
        });
    }
}));