/**
 * NexusVerse Algorithms Library - Graph Traversal, Shortest Path & Flow
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NexusGraphs = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  class GraphNetwork {
    constructor(isDirected = false) {
      this.adjacencyList = new Map();
      this.isDirected = isDirected;
    }

    addVertex(vertex) {
      if (!this.adjacencyList.has(vertex)) {
        this.adjacencyList.set(vertex, new Map());
      }
    }

    addEdge(v1, v2, weight = 1) {
      this.addVertex(v1);
      this.addVertex(v2);
      this.adjacencyList.get(v1).set(v2, weight);
      if (!this.isDirected) {
        this.adjacencyList.get(v2).set(v1, weight);
      }
    }

    bfs(startNode) {
      const visited = new Set();
      const queue = [startNode];
      const result = [];
      visited.add(startNode);

      while (queue.length > 0) {
        const current = queue.shift();
        result.push(current);

        const neighbors = this.adjacencyList.get(current) || new Map();
        for (const [neighbor] of neighbors) {
          if (!visited.has(neighbor)) {
            visited.add(neighbor);
            queue.push(neighbor);
          }
        }
      }
      return result;
    }

    dfs(startNode) {
      const visited = new Set();
      const result = [];

      const traverse = (node) => {
        visited.add(node);
        result.push(node);
        const neighbors = this.adjacencyList.get(node) || new Map();
        for (const [neighbor] of neighbors) {
          if (!visited.has(neighbor)) {
            traverse(neighbor);
          }
        }
      };

      traverse(startNode);
      return result;
    }

    dijkstra(startNode, endNode) {
      const distances = new Map();
      const previous = new Map();
      const unvisited = new Set();

      for (const [vertex] of this.adjacencyList) {
        distances.set(vertex, vertex === startNode ? 0 : Infinity);
        previous.set(vertex, null);
        unvisited.add(vertex);
      }

      while (unvisited.size > 0) {
        let current = null;
        let minDistance = Infinity;

        for (const node of unvisited) {
          if (distances.get(node) < minDistance) {
            minDistance = distances.get(node);
            current = node;
          }
        }

        if (current === null || minDistance === Infinity) break;
        if (current === endNode) break;

        unvisited.delete(current);
        const neighbors = this.adjacencyList.get(current);

        for (const [neighbor, weight] of neighbors) {
          if (unvisited.has(neighbor)) {
            const alt = distances.get(current) + weight;
            if (alt < distances.get(neighbor)) {
              distances.set(neighbor, alt);
              previous.set(neighbor, current);
            }
          }
        }
      }

      const path = [];
      let step = endNode;
      while (step !== null) {
        path.unshift(step);
        step = previous.get(step);
      }

      return {
        distance: distances.get(endNode),
        path: path[0] === startNode ? path : []
      };
    }
  }

  return GraphNetwork;
}));
