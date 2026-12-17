class Component extends DCLogic {
  constructor(p) { super(p); this.state = { tab: 'all' }; }
  renderVals() {
    const tab = this.state.tab;
    const defs = [['all', 'All courses (6)'], ['enrolled', 'Enrolled (2)'], ['finished', 'Finished (1)']];
    const tabs = defs.map(([id, label]) => ({ label,
      style: 'height: 44px; padding: 0 18px; border-radius: 99px; font-size: 14px; font-weight: 600; cursor: pointer; ' + (tab === id ? 'border: none; background: #17193A; color: #FFFFFF;' : 'border: 1px solid #D5D5EA; background: #FFFFFF; color: #17193A;'),
      pick: () => this.setState({ tab: id }) }));
    return { tabs, isAll: tab === 'all', isEnrolled: tab === 'enrolled', isFinished: tab === 'finished' };
  }
}
