// The budget lines of claude-workflow's verdict.mjs, without its Node parts (usage figures, GitHub).
// The normal lines, not the holiday ones. https://github.com/TC6IDM/claude-workflow/blob/main/issues-sprint/sprint/verdict.mjs
export const LINES = { smallAt: 80, newAt: 94, stopAt: 96, weeklyNewAt: 98, weeklyStopAt: 99 };
export function judge(session, weekly, l = LINES) {
  return session >= l.stopAt || weekly >= l.weeklyStopAt ? 'STOP'
    : session >= l.newAt || weekly >= l.weeklyNewAt ? 'WRAP'
    : session >= l.smallAt ? 'SMALL' : 'GO';
}
