class Component extends DCLogic {
  constructor(p) { super(p); this.state = { method: 'card', plan: 'inst', sent: false }; }
  renderVals() {
    const { method, plan, sent } = this.state;
    const opt = (cur, id, label, note, key) => ({ label, note,
      style: 'width: 100%; display: flex; align-items: center; gap: 12px; padding: 12px 14px; border-radius: 12px; cursor: pointer; background: #FFFFFF; color: #17193A; ' + (cur === id ? 'border: 2px solid #1523A2;' : 'border: 1px solid #D5D5EA;'),
      dot: 'width: 18px; height: 18px; flex-shrink: 0; border-radius: 99px; box-sizing: border-box; ' + (cur === id ? 'border: 6px solid #1523A2;' : 'border: 1.5px solid #B8B9D6;'),
      pick: () => this.setState({ [key]: id }) });
    const plans = [opt(plan, 'full', 'Pay in full', 'One payment', 'plan'), opt(plan, 'inst', 'Advance + installments', '40% now, then 3 monthly payments', 'plan')];
    const methods = [opt(method, 'card', 'Pay online by card', 'Instant — office confirms quickly', 'method'), opt(method, 'slip', 'Bank transfer', 'Upload your payment slip', 'method'), opt(method, 'office', 'Pay at the office', 'Malabe campus, then office confirms', 'method')];
    return { plans, methods, isInst: plan === 'inst', isSlip: method === 'slip', sent, notSent: !sent,
      cta: plan === 'inst' ? 'Pay advance & register' : (method === 'card' ? 'Register & pay now' : 'Register for course'),
      send: () => this.setState({ sent: true }) };
  }
}
