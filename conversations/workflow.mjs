export const phases = Object.freeze(['preview','initial','review','reflection','archived']);
export function canTransition(from,to) {
  return phases.includes(from) && phases.indexOf(to) === phases.indexOf(from)+1 && phases.includes(to);
}
export function contributionKind(phase) {
  return phase === 'initial' ? 'initial' : phase === 'reflection' ? 'final' : null;
}
export function validateContribution({phase,body,alreadySubmitted=false,authenticated=false,hasReadBoth=false}) {
  if (!authenticated) return 'Sign in required';
  const kind = contributionKind(phase);
  if (!kind) return 'Submissions closed';
  if (alreadySubmitted) return 'One contribution per phase';
  if (kind === 'final' && !hasReadBoth) return 'Read both selected perspectives first';
  if (typeof body !== 'string' || body.trim().length < 20 || body.trim().length > 6000) return 'Use 20–6000 characters';
  return null;
}
export function validSelection(ids,eligibleIds) {
  return Array.isArray(ids) && ids.length === 2 && new Set(ids).size === 2 && ids.every(id => eligibleIds.includes(id));
}
