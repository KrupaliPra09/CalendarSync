/**
 * Dummy events seeded on first launch (when local storage is empty).
 * Includes multiple events on the same day so the views (cell dots,
 * agenda list, timeline overlap layout) can be exercised end-to-end.
 */
import { addDays, atTimeISO } from '../utils/dateUtils';
import COLORS from './colors';

const today = new Date();
const PALETTE = COLORS.eventPalette;

const DUMMY_EVENTS = [
  /* ----- TODAY: 4 events, including two overlaps ----- */
  {
    id: 'seed-1',
    title: 'Team standup',
    description: 'Daily sync — share blockers and the plan for the day.',
    location: 'Zoom',
    startDate: atTimeISO(today, 9, 30),
    endDate: atTimeISO(today, 10, 0),
    color: PALETTE[0],
    source: 'app',
  },
  {
    id: 'seed-2',
    title: '1:1 with Priya',
    description: 'Career chat and Q3 goals.',
    location: 'Coffee corner',
    startDate: atTimeISO(today, 11, 0),
    endDate: atTimeISO(today, 11, 30),
    color: PALETTE[4],
    source: 'app',
  },
  {
    id: 'seed-3',
    title: 'Lunch — interview panel',
    description: 'Debrief with the panel about candidate A.',
    location: 'Cafeteria',
    startDate: atTimeISO(today, 12, 30),
    endDate: atTimeISO(today, 13, 30),
    color: PALETTE[2],
    source: 'app',
  },
  {
    id: 'seed-4',
    title: 'Design review (overlapping)',
    description: 'Walkthrough of the new onboarding flow.',
    location: 'Conference Room A',
    startDate: atTimeISO(today, 13, 0),
    endDate: atTimeISO(today, 14, 0),
    color: PALETTE[3],
    source: 'app',
  },

  /* ----- TOMORROW: focused work block + late call ----- */
  {
    id: 'seed-5',
    title: 'Deep work — auth refactor',
    description: 'No meetings, headphones on.',
    location: 'Desk',
    startDate: atTimeISO(addDays(today, 1), 9, 0),
    endDate: atTimeISO(addDays(today, 1), 12, 0),
    color: PALETTE[5],
    source: 'app',
  },
  {
    id: 'seed-6',
    title: 'Client call — Acme Co.',
    description: 'Weekly sync, demo the new dashboard.',
    location: 'Zoom',
    startDate: atTimeISO(addDays(today, 1), 17, 0),
    endDate: atTimeISO(addDays(today, 1), 17, 45),
    color: PALETTE[1],
    source: 'app',
  },

  /* ----- +2 days ----- */
  {
    id: 'seed-7',
    title: 'Gym — leg day',
    description: 'Squats and lunges.',
    location: 'Fitness First',
    startDate: atTimeISO(addDays(today, 2), 18, 30),
    endDate: atTimeISO(addDays(today, 2), 19, 30),
    color: PALETTE[2],
    source: 'app',
  },

  /* ----- +3 days: 3 events same day ----- */
  {
    id: 'seed-8',
    title: 'Sprint review',
    description: 'Show & tell with stakeholders.',
    location: 'Main hall',
    startDate: atTimeISO(addDays(today, 3), 10, 0),
    endDate: atTimeISO(addDays(today, 3), 11, 0),
    color: PALETTE[0],
    source: 'app',
  },
  {
    id: 'seed-9',
    title: 'Sprint retro',
    description: 'What went well, what didn’t, what to try.',
    location: 'Main hall',
    startDate: atTimeISO(addDays(today, 3), 11, 15),
    endDate: atTimeISO(addDays(today, 3), 12, 15),
    color: PALETTE[6],
    source: 'app',
  },
  {
    id: 'seed-10',
    title: 'Dentist',
    description: 'Cleaning + check-up.',
    location: 'Dr. Patel’s office',
    startDate: atTimeISO(addDays(today, 3), 16, 0),
    endDate: atTimeISO(addDays(today, 3), 17, 0),
    color: PALETTE[3],
    source: 'app',
  },

  /* ----- +4 ----- */
  {
    id: 'seed-11',
    title: 'Quarterly planning',
    description: 'Set OKRs and align on Q+1 priorities.',
    location: 'HQ — Floor 3',
    startDate: atTimeISO(addDays(today, 4), 11, 0),
    endDate: atTimeISO(addDays(today, 4), 13, 0),
    color: PALETTE[1],
    source: 'app',
  },

  /* ----- +6 ----- */
  {
    id: 'seed-12',
    title: 'Coffee with Alex',
    description: 'Catch-up over coffee — informal chat.',
    location: 'Blue Bottle Coffee',
    startDate: atTimeISO(addDays(today, 6), 16, 0),
    endDate: atTimeISO(addDays(today, 6), 17, 0),
    color: PALETTE[4],
    source: 'app',
  },
];

export default DUMMY_EVENTS;
