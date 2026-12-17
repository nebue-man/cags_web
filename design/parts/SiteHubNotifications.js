class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 'all', read: false }; }
  renderVals() {
    const { tab, read } = this.state;
    const all = [
      { k: 'asg', kind: 'bad', title: 'Upload failed — Assignment 2', body: 'Your file was larger than 20 MB. Please upload a smaller PDF before Fri 18 Dec, 11:59 PM.', when: '10 min ago', unread: true, action: 'Try again', href: 'SiteCourseAssignments.dc.html' },
      { k: 'class', kind: 'info', title: 'Online class in 1 hour', body: 'Trading Gemmology · Tue 15 Dec · 9:00 AM. The join link is ready.', when: '1 h ago', unread: true, action: 'Join online class', href: 'SiteEnrolledCourse.dc.html' },
      { k: 'asg', kind: 'good', title: 'Assignment submitted', body: 'Assignment 1 — Refractive index report was received on 3 Dec, 6:14 PM.', when: '3 Dec', unread: false, action: '', href: '' },
      { k: 'results', kind: 'good', title: 'New result published', body: 'Assignment 1 — Refractive index report: 82 / 100.', when: 'Yesterday', unread: true, action: 'View results', href: 'SiteHubResults.dc.html' },
      { k: 'class', kind: 'info', title: 'Practical booking confirmed', body: 'Topic 9 · Tue 15 Dec · 9:00 – 11:00 AM · Lab 1. Show your QR at the gate.', when: 'Yesterday', unread: true, action: 'My practicals', href: 'SiteCoursePracticals.dc.html' },
      { k: 'class', kind: 'warn', title: 'Recording removed tomorrow', body: 'Online class — 8 Dec will no longer be available after 14 Dec.', when: '2 days ago', unread: false, action: 'Watch now', href: 'SiteCourseRecordings.dc.html' },
      { k: 'pay', kind: 'warn', title: 'Installment due soon', body: 'CAD Jewellery Designing · Installment 1 · due 12 Jan.', when: '2 days ago', unread: false, action: 'Pay now', href: 'SiteHubPayments.dc.html' }
    ];
    const tone = { good: ['#DDF3E8', '#146C43', '✓'], bad: ['#FEE2E2', '#991B1B', '!'], info: ['#E6E7F8', '#1523A2', 'i'], warn: ['#FBF3DC', '#6B5214', '!'] };
    const defs = [['all', 'All'], ['unread', 'Unread'], ['class', 'Classes'], ['asg', 'Assignments'], ['results', 'Results'], ['pay', 'Payments']];
    const tabs = defs.map(([id, label]) => ({ label,
      style: 'height: 40px; padding: 0 16px; border-radius: 99px; font-size: 14px; font-weight: 600; cursor: pointer; ' + (tab === id ? 'border: none; background: #17193A; color: #FFFFFF;' : 'border: 1px solid #D5D5EA; background: #FFFFFF; color: #17193A;'),
      pick: () => this.setState({ tab: id }) }));
    const items = all.filter((n) => tab === 'all' || (tab === 'unread' ? n.unread && !read : n.k === tab)).map((n) => {
      const u = n.unread && !read, t = tone[n.kind];
      return { ...n, unread: u, hasAction: !!n.action, glyph: t[2],
        row: 'display: flex; gap: 14px; align-items: flex-start; padding: 16px 22px; border-bottom: 1px solid #ECECF6; ' + (u ? 'background: #F7F7FC;' : ''),
        icon: 'width: 36px; height: 36px; flex-shrink: 0; border-radius: 99px; display: flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; background: ' + t[0] + '; color: ' + t[1] + ';' };
    });
    return { tabs, items, readAll: () => this.setState({ read: true }) };
  }
}
