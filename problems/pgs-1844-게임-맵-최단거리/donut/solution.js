function solution(maps) {
  const dist = new Array(maps.length).fill(false).map(() => new Array(maps[0].length).fill(Infinity));
  const visited = new Array(maps.length).fill(false).map(() => new Array(maps[0].length).fill(false));

  function getCanGoP(map, p) {
    const answer = [];
    const x = p[0];
    const y = p[1];
    const ds = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    for (const [dx, dy] of ds) {
      const newX = x + dx;
      const newY = y + dy;
      if (newX < 0 || newY < 0) continue;
      if (newX >= map.length || newY >= map[0].length) continue;
      if (map[newX][newY] !== 1) continue;
      answer.push([newX, newY]);
    }
    return answer;
  }

  function bfs(graph, start) {
    const q = [{ node: start, depth: 1 }];
    let head = 0;
    visited[start[0]][start[1]] = true;

    while (head < q.length) {
      const { node, depth } = q[head++];
      dist[node[0]][node[1]] = depth;

      for (const next of getCanGoP(graph, node)) {
        if (visited[next[0]][next[1]]) continue;
        visited[next[0]][next[1]] = true;
        q.push({ node: next, depth: depth + 1 });
      }
    }
  }

  bfs(maps, [0, 0]);

  const answer = dist[maps.length - 1][maps[0].length - 1];
  return answer !== Infinity ? answer : -1;
}
