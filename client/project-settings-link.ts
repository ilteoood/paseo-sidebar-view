type ProjectReference = {
  readonly hostId: string;
  readonly id: string;
};

export function buildProjectSettingsRoute(reference: ProjectReference): string {
  const hostId = encodeURIComponent(reference.hostId);
  const projectId = encodeURIComponent(reference.id);
  return `/settings/hosts/${hostId}/projects/${projectId}`;
}

export function buildProjectSettingsDeepLink(reference: ProjectReference): string {
  return `paseo://${buildProjectSettingsRoute(reference).slice(1)}`;
}
