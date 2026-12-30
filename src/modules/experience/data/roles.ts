import type { Role } from '../domain/role';

/**
 * The timeline is small and stable, so it lives here rather than in a content
 * collection. Only this file changes if it ever moves to one.
 */
const ROLES: readonly Role[] = [
  {
    id: 'assisted-living',
    company: 'Assisted Living Magazine',
    title: 'Software Developer',
    start: '2026-09',
    end: null,
  },
  {
    id: 'assisted-living-lead',
    company: 'Assisted Living Magazine',
    // Starts with the job, not with the promotion: leading the team in 06/2026
    // was added to the development work, so that date lives in the summary.
    title: 'Tech Lead & Software Developer',
    start: '2025-07',
    end: '2026-09',
  },
  {
    id: 'sidetool',
    company: 'Sidetool',
    title: 'Software Developer',
    start: '2024-10',
    end: '2025-07',
  },
  {
    id: 'activa',
    company: 'Activa Soluciones IT',
    title: 'Odoo Consultant',
    start: '2023-07',
    end: '2024-10',
  },
  {
    id: 'freelance',
    company: 'Freelance',
    title: 'Web Developer',
    start: '2022-01',
    end: null,
  },
];

export function getRoles(): readonly Role[] {
  return ROLES;
}

/**
 * Today as `YYYY-MM`. Ambient, non-deterministic input, so it lives out here
 * rather than in domain. On a static export this is the build month, which is
 * the honest answer: the page says what was true when it was built.
 */
export function currentMonth(now: Date = new Date()): string {
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}
