// Returns a flat array of all direct and indirect dependencies for a task
export function getAllDependencies(
  taskId: string,
  tasks: Record<string, { dependencies?: string[] }>
): string[] {
  const result = new Set<string>();
  const visit = (id: string) => {
    if (!tasks[id] || !tasks[id].dependencies) return;
    for (const dep of tasks[id].dependencies!) {
      if (!result.has(dep)) {
        result.add(dep);
        visit(dep);
      }
    }
  };
  visit(taskId);
  return Array.from(result);
}

// Checks if a dependency chain would cause a cycle
export function wouldCauseCycle(
  taskId: string,
  dependencyId: string,
  tasks: Record<string, { dependencies?: string[] }>
): boolean {
  return getAllDependencies(dependencyId, tasks).includes(taskId);
}
