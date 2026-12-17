class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 'rec', sent: false }; }
  renderVals() {
    const { tab, sent } = this.state;
    const cfg = {
      rec: ['Recording', 'Upload a recording', 'Title', 'Online class — 15 Dec', 'Remove after', '7 days', 'Drop the video file here or paste a video link'],
      asg: ['Assignment', 'Open an assignment', 'Title', 'Assignment 3 — Market pricing case', 'Open – close', '21 Dec – 28 Dec', 'Attach the brief (optional)'],
      slot: ['Practical slots', 'Add practical time slots', 'Topic & date', 'Topic 10 · Mon 21 Dec 9:00', 'Seats', '70', 'Add another slot'],
      marks: ['Marks', 'Enter marks', 'Assessment', 'Assignment 1', 'Students marked', '61 / 64', 'Upload the marks sheet (Excel) or enter them in the table'],
      att: ['Attendance change', 'Change attendance by hand', 'Student ID', 'CAGS-1877', 'Change', 'Absent → Present', 'Attach proof (optional), e.g. signed register']
    };
    const c = cfg[tab];
    const tabs = Object.keys(cfg).map((id) => ({ label: cfg[id][0],
      style: 'height: 40px; padding: 0 16px; border-radius: 99px; font-size: 14px; font-weight: 600; cursor: pointer; ' + (tab === id ? 'border: none; background: #17193A; color: #FFFFFF;' : 'border: 1px solid #D5D5EA; background: #FFFFFF; color: #17193A;'),
      pick: () => this.setState({ tab: id, sent: false }) }));
    return { tabs, heading: c[1], fieldA: c[2], valueA: c[3], fieldB: c[4], valueB: c[5], dropText: c[6], kindLower: c[0].toLowerCase(),
      sent, notSent: !sent, send: () => this.setState({ sent: true }), again: () => this.setState({ sent: false }) };
  }
}
