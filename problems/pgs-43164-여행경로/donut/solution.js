function solution(tickets) {
  tickets.sort();
  const n = tickets.length;

  // 큐에는 "지금까지의 경로"와 "사용한 항공권 표시"를 함께 넣습니다.
  const queue = [{ path: ["ICN"], used: Array(n).fill(false) }];
  let head = 0;

  while (head < queue.length) {
    const { path, used } = queue[head];
    queue[head++] = null; // 처리한 상태는 메모리에서 지웁니다.

    // 항공권을 모두 사용한 경로를 처음 꺼내면 바로 반환합니다.
    if (path.length === n + 1) return path;

    const cur = path[path.length - 1];
    let prevTo = null;

    for (let i = 0; i < n; i++) {
      const [from, to] = tickets[i];
      // 같은 출발지와 도착지를 가진 항공권이 여러 장이면 한 번만 시도합니다.
      if (used[i] || from !== cur || to === prevTo) continue;
      prevTo = to;

      const nextUsed = [...used];
      nextUsed[i] = true;
      queue.push({ path: [...path, to], used: nextUsed });
    }
  }
}
