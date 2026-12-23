function weekShape(state, week) {
  const { sessions = 0, classes = 0 } = state.qty;
  const slots = sessions + classes;
  const extra = state.selected.programme ? Math.max(0, week.programmeDays - slots) : 0;
  return {
    days: Math.min(6, slots + extra),
    minutes: sessions * week.sessionMinutes + classes * week.classMinutes + extra * week.programmeMinutes
  };
}
if (typeof module !== 'undefined') module.exports = weekShape;
