export function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function severityStyles(severity) {
  switch (severity) {
    case 'Mild':
      return { text: 'text-secondary-700', bg: 'bg-secondary-50', dot: 'bg-secondary-500', border: 'border-secondary-100' };
    case 'Severe':
      return { text: 'text-danger-600', bg: 'bg-danger-50', dot: 'bg-danger-500', border: 'border-danger-100' };
    case 'Moderate':
    default:
      return { text: 'text-accent-600', bg: 'bg-accent-50', dot: 'bg-accent-500', border: 'border-accent-100' };
  }
}

export function confidenceColor(confidence) {
  if (confidence >= 90) return '#10B981';
  if (confidence >= 70) return '#F59E0B';
  return '#EF4444';
}
