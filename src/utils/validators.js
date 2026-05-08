/**
 * Tiny validators used by the event form.
 */

/** Validate a draft event before saving. Returns null when valid, else an error message. */
export const validateEvent = (draft) => {
  if (!draft) return 'Missing event';
  if (!draft.title || draft.title.trim().length === 0)
    return 'Title is required';

  const start = new Date(draft.startDate).getTime();
  const end = new Date(draft.endDate).getTime();
  if (Number.isNaN(start) || Number.isNaN(end)) return 'Invalid date';
  if (end <= start) return 'End time must be after start time';

  return null;
};
