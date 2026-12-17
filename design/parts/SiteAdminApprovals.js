class Component extends DCLogic {
  constructor(p) { super(p); this.state = { st: {} }; }
  renderVals() {
    const st = this.state.st;
    const list = [
      { id: 1, type: 'Recording', title: 'Upload recording — Online class 15 Dec', detail: 'Trading Gemmology · Batch 38 · remove after 7 days · watch only', by: 'Nimal · Lecturer', when: '10 min ago' },
      { id: 2, type: 'Practicals', title: 'Add 2 practical slots — Topic 10', detail: 'Mon 21 Dec 9:00 (70 seats) · Wed 23 Dec 2:00 (30 seats)', by: 'Nimal · Lecturer', when: '25 min ago' },
      { id: 3, type: 'Results', title: 'Publish marks — Assignment 1', detail: '61 students · Trading Gemmology · Batch 38', by: 'Nimal · Lecturer', when: '1 h ago' },
      { id: 4, type: 'Attendance', title: 'Change attendance — CAGS-1877', detail: 'Topic 8 · Absent → Present · "QR phone battery dead, signed register"', by: 'Sanduni · Office', when: '2 h ago' },
      { id: 5, type: 'Student', title: 'Create profile & send credentials — REG-2026-0418', detail: 'Kavindi Fernando · NIC 200012345678 · NIC check passed', by: 'Sanduni · Office', when: '3 h ago' },
      { id: 6, type: 'Delete', title: 'Delete study material — Lesson 2.pdf', detail: 'Trading Gemmology · Batch 38 · reason: replaced by new version', by: 'Nimal · Lecturer', when: 'Yesterday' }
    ];
    const items = list.map((r) => {
      const s = st[r.id];
      return { ...r, pending: !s, done: !!s,
        tag: 'font-size: 12px; font-weight: 700; padding: 6px 12px; border-radius: 99px; min-width: 84px; text-align: center; ' + (r.type === 'Delete' ? 'background: #FEE2E2; color: #991B1B;' : 'background: #E6E7F8; color: #1523A2;'),
        doneText: s === 'ok' ? 'Approved · live now' : 'Rejected · staff notified',
        doneStyle: 'font-size: 13px; font-weight: 700; padding: 8px 14px; border-radius: 99px; ' + (s === 'ok' ? 'background: #DDF3E8; color: #146C43;' : 'background: #F2F1FB; color: #3B3E5E;'),
        approve: () => this.setState({ st: { ...this.state.st, [r.id]: 'ok' } }),
        reject: () => this.setState({ st: { ...this.state.st, [r.id]: 'no' } }) };
    });
    const left = list.length - Object.keys(st).length;
    return { items, pendingText: left + ' waiting' };
  }
}
