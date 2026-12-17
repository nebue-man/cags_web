class Component extends DCLogic {
  constructor(p) { super(p); this.state = { c: 'tg', f: 'all', s: 'new' }; }
  renderVals() {
    const { c, f, s } = this.state;
    const courseDefs = [
      { id: 'tg', name: 'Trading Gemmology', meta: 'Theory 6 / 6 · Practicals 8 / 12', pct: 78, tag: 'In progress' },
      { id: 'cad', name: 'CAD Jewellery Designing', meta: 'Starts [date]', pct: 0, tag: 'Not started' },
      { id: 'cut', name: 'Master Gem Cutting', meta: '6 / 6 days · finished', pct: 100, tag: 'Finished' }
    ];
    const data = [
      { c: 'tg', d: 14, date: 'Mon 14 Dec', type: 'Practical', n: 108, cls: 'Topic 8', how: 'QR · 9:02 AM', ok: true },
      { c: 'tg', d: 11, date: 'Fri 11 Dec', type: 'Practical', n: 107, cls: 'Topic 7', how: 'QR · 2:01 PM', ok: true },
      { c: 'tg', d: 11, date: 'Fri 11 Dec', type: 'Practical', n: 106, cls: 'Topic 6', how: 'QR · 11:28 AM', ok: true },
      { c: 'tg', d: 10, date: 'Thu 10 Dec', type: 'Online', n: 7, cls: 'Online class · [Lesson title]', how: 'Joined 8:58 AM', ok: true },
      { c: 'tg', d: 9, date: 'Wed 9 Dec', type: 'Practical', n: 105, cls: 'Topic 5', how: 'Marked by office', ok: true },
      { c: 'tg', d: 8, date: 'Tue 8 Dec', type: 'Practical', n: 104, cls: 'Topic 4', how: 'Not checked in', ok: false },
      { c: 'tg', d: 3, date: 'Thu 3 Dec', type: 'Theory', n: 6, cls: 'Theory · Day 6', how: 'QR · 8:55 AM', ok: true },
      { c: 'tg', d: 2, date: 'Wed 2 Dec', type: 'Theory', n: 5, cls: 'Theory · Day 5', how: 'QR · 8:51 AM', ok: true },
      { c: 'cut', d: -100, date: 'Sat 8 Aug', type: 'Practical', n: 106, cls: 'Cutting · Day 6', how: 'QR · 8:57 AM', ok: true },
      { c: 'cut', d: -101, date: 'Fri 7 Aug', type: 'Practical', n: 105, cls: 'Cutting · Day 5', how: 'QR · 9:01 AM', ok: true },
      { c: 'cut', d: -102, date: 'Thu 6 Aug', type: 'Practical', n: 104, cls: 'Cutting · Day 4', how: 'QR · 8:49 AM', ok: true },
      { c: 'cut', d: -103, date: 'Wed 5 Aug', type: 'Theory', n: 3, cls: 'Theory · Day 3', how: 'QR · 8:55 AM', ok: true },
      { c: 'cut', d: -104, date: 'Tue 4 Aug', type: 'Theory', n: 2, cls: 'Theory · Day 2', how: 'Marked by office', ok: true },
      { c: 'cut', d: -105, date: 'Mon 3 Aug', type: 'Theory', n: 1, cls: 'Theory · Day 1', how: 'QR · 8:52 AM', ok: true }
    ];
    const pill = 'font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 99px; white-space: nowrap; ';
    const courses = courseDefs.map((x) => ({ ...x, pressed: c === x.id ? 'true' : 'false',
      style: 'display: flex; flex-direction: column; gap: 8px; text-align: left; padding: 18px; border-radius: 18px; cursor: pointer; background: #FFFFFF; color: #17193A; font: inherit; ' + (c === x.id ? 'border: 2px solid #1523A2; box-shadow: 0 10px 24px rgba(21,35,162,0.12);' : 'border: 2px solid transparent;'),
      tagStyle: pill + (x.pct === 100 ? 'background: #DDF3E8; color: #146C43;' : x.pct ? 'background: #E6E7F8; color: #1523A2;' : 'background: #F2F1FB; color: #3B3E5E;'),
      bar: 'display: block; height: 100%; background: #1523A2; width: ' + x.pct + '%;',
      pick: () => this.setState({ c: x.id }) }));
    const chip = (on) => 'height: 36px; padding: 0 14px; border-radius: 99px; font-size: 13px; font-weight: 600; cursor: pointer; ' + (on ? 'border: none; background: #17193A; color: #FFFFFF;' : 'border: 1px solid #D5D5EA; background: #FFFFFF; color: #17193A;');
    const filters = [['all', 'All classes'], ['Theory', 'Theory'], ['Practical', 'Practicals'], ['Online', 'Online']].map(([id, label]) => ({ label, style: chip(f === id), pick: () => this.setState({ f: id }) }));
    const sorts = [['new', 'Newest'], ['old', 'Oldest'], ['cls', 'By class']].map(([id, label]) => ({ label, style: chip(s === id), pick: () => this.setState({ s: id }) }));
    const rank = { Theory: 0, Online: 1, Practical: 2 };
    let rows = data.filter((r) => r.c === c && (f === 'all' || r.type === f));
    rows = rows.slice().sort((a, b) => s === 'new' ? b.d - a.d : s === 'old' ? a.d - b.d : (a.type === b.type ? a.n - b.n : rank[a.type] - rank[b.type]));
    const p2 = 'font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 99px; white-space: nowrap; ';
    rows = rows.map((r) => ({ ...r,
      typeStyle: p2 + (r.type === 'Practical' ? 'background: #E6E7F8; color: #1523A2;' : r.type === 'Online' ? 'background: #FBF3DC; color: #6B5214;' : 'background: #F2F1FB; color: #3B3E5E;'),
      status: r.ok ? 'Present' : 'Absent',
      statusStyle: p2 + (r.ok ? 'background: #DDF3E8; color: #146C43;' : 'background: #FEE2E2; color: #991B1B;') }));
    const cur = courseDefs.find((x) => x.id === c);
    return { courses, filters, sorts, rows, count: rows.length, courseName: cur.name, empty: rows.length === 0,
      emptyText: c === 'cad' ? 'No classes yet — attendance will appear here once the course starts.' : 'No sessions match this filter.' };
  }
}
