class Component extends DCLogic {
  constructor(p) { super(p); this.state = { course: 'all', batch: 'all', sort: 'course' }; }
  renderVals() {
    const { course, batch, sort } = this.state;
    const data = [
      ['CAGS-0142', 'Kavindi Fernando', 'Trading Gemmology', '38', 14, 18, 'progress'],
      ['CAGS-0761', 'Ruwan Jayasinghe', 'Trading Gemmology', '38', 18, 18, 'done'],
      ['CAGS-1530', 'Chathura Dissanayake', 'Trading Gemmology', '38', 9, 18, 'progress'],
      ['CAGS-1877', 'Hiruni Gunasekara', 'Trading Gemmology', '39', 7, 12, 'progress'],
      ['CAGS-2205', 'Malith Senanayake', 'Trading Gemmology', '39', 11, 12, 'progress'],
      ['CAGS-2311', 'Dinuka Rathnayake', 'Trading Gemmology', '39', 4, 12, 'progress'],
      ['CAGS-0417', 'Nuwan Perera', 'CAD Jewellery', 'C-2', 10, 12, 'progress'],
      ['CAGS-0988', 'Shalini Rajan', 'CAD Jewellery', 'C-2', 12, 12, 'done'],
      ['CAGS-0142', 'Kavindi Fernando', 'Master Gem Cutting', 'G-5', 6, 6, 'done'],
      ['CAGS-0333', 'Mohamed Rizwan', 'Master Gem Cutting', 'G-5', 4, 6, 'progress']
    ].map(([id, name, c, b, att, total, st]) => ({ id, name, course: c, batch: b, att, total, st, pct: Math.round(att / total * 100) }));
    const chip = (on) => 'height: 36px; padding: 0 14px; border-radius: 99px; font-size: 13px; font-weight: 600; cursor: pointer; ' + (on ? 'border: none; background: #17193A; color: #FFFFFF;' : 'border: 1px solid #D5D5EA; background: #FFFFFF; color: #17193A;');
    const courses = ['all', 'Trading Gemmology', 'CAD Jewellery', 'Master Gem Cutting'];
    const courseChips = courses.map((c) => ({ label: c === 'all' ? 'All courses' : c, style: chip(course === c), pick: () => this.setState({ course: c, batch: 'all' }) }));
    const batches = ['all'].concat([...new Set(data.filter((r) => course === 'all' || r.course === course).map((r) => r.batch))]);
    const batchChips = batches.map((b) => ({ label: b === 'all' ? 'All batches' : 'Batch ' + b, style: chip(batch === b), pick: () => this.setState({ batch: b }) }));
    const sorts = [['course', 'Course'], ['batch', 'Batch'], ['low', 'Lowest attendance'], ['id', 'Student ID']];
    const sortChips = sorts.map(([id, label]) => ({ label, style: chip(sort === id), pick: () => this.setState({ sort: id }) }));
    let rows = data.filter((r) => (course === 'all' || r.course === course) && (batch === 'all' || r.batch === batch));
    const cmp = { course: (a, b) => a.course.localeCompare(b.course) || a.batch.localeCompare(b.batch) || a.id.localeCompare(b.id),
      batch: (a, b) => a.batch.localeCompare(b.batch) || a.course.localeCompare(b.course) || a.id.localeCompare(b.id),
      low: (a, b) => a.pct - b.pct, id: (a, b) => a.id.localeCompare(b.id) || a.course.localeCompare(b.course) };
    rows = rows.slice().sort(cmp[sort]);
    const pill = 'font-size: 12px; font-weight: 700; padding: 4px 10px; border-radius: 99px; white-space: nowrap; ';
    const out = rows.map((r) => {
      const risk = r.st !== 'done' && r.pct < 75;
      return { ...r, abs: r.total - r.att,
        bar: 'display: block; height: 100%; width: ' + r.pct + '%; background: ' + (risk ? '#B91C1C' : '#1523A2') + ';',
        status: r.st === 'done' ? 'Completed' : risk ? 'At risk' : 'On track',
        statusStyle: pill + (r.st === 'done' ? 'background: #DDF3E8; color: #146C43;' : risk ? 'background: #FEE2E2; color: #991B1B;' : 'background: #E6E7F8; color: #1523A2;') };
    });
    const avg = out.length ? Math.round(out.reduce((s, r) => s + r.pct, 0) / out.length) : 0;
    return { courseChips, batchChips, sortChips, rows: out, shown: out.length, avg,
      risk: out.filter((r) => r.status === 'At risk').length, done: out.filter((r) => r.status === 'Completed').length, empty: out.length === 0 };
  }
}
