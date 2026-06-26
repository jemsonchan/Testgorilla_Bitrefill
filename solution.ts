import * as readline from 'readline';

const MAX_NODES = 256;

interface Edge {
  u: number;
  v: number;
}

// Candidate function
function findLongestPath(graph: Edge[], n: number): number {
  // Build adjacency list and indegree counts.
  const adj: number[][] = Array.from({ length: n }, () => []);
  const indegree: number[] = new Array(n).fill(0);

  for (const edge of graph) {
    adj[edge.u].push(edge.v);
    indegree[edge.v]++;
  }

  // Topological sort using Kahn's algorithm.
  const queue: number[] = [];
  for (let i = 0; i < n; i++) {
    if (indegree[i] === 0) queue.push(i);
  }

  const topo: number[] = [];
  let head = 0;
  while (head < queue.length) {
    const node = queue[head++];
    topo.push(node);
    for (const next of adj[node]) {
      if (--indegree[next] === 0) queue.push(next);
    }
  }

  // DP over the topological order: dist[v] = longest path (in edges) ending at v.
  const dist: number[] = new Array(n).fill(0);
  let longest = 0;
  for (const node of topo) {
    for (const next of adj[node]) {
      if (dist[node] + 1 > dist[next]) {
        dist[next] = dist[node] + 1;
        if (dist[next] > longest) longest = dist[next];
      }
    }
  }

  return longest;
}

function main(): void {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    terminal: false,
  });

  let inputData = '';
  rl.on('line', (line: string) => {
    inputData += line + ' ';
  });

  rl.on('close', () => {
    // Parse an edge list such as: [(0, 1), (0, 2), (1, 3), (3, 4)]
    const edges: Edge[] = [];
    let maxNode = -1;
    const regex = /\(\s*(\d+)\s*,\s*(\d+)\s*\)/g;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(inputData)) !== null) {
      const u = parseInt(match[1], 10);
      const v = parseInt(match[2], 10);
      edges.push({ u, v });
      maxNode = Math.max(maxNode, u, v);
    }

    const n = maxNode + 1;
    console.log(findLongestPath(edges, n));
  });
}

main();
