/* Tiny template runtime for the CAGS UI prototype.
   Supports {{ path }} holes, <sc-if value>, <sc-for list as>, and onClick handlers
   returned from Component.renderVals(). No dependencies. */
(function () {
  function lookup(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  var WHOLE = /^\s*\{\{([^}]+)\}\}\s*$/;
  var ANY = /\{\{([^}]+)\}\}/g;
  function interp(str, scope) {
    return str.replace(ANY, function (_, p) { var v = lookup(scope, p); return v == null ? '' : String(v); });
  }
  function build(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(interp(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-if') {
      var m = WHOLE.exec(node.getAttribute('value') || '');
      if (m && lookup(scope, m[1])) node.childNodes.forEach(function (c) { build(c, scope, out); });
      return;
    }
    if (tag === 'sc-for') {
      var lm = WHOLE.exec(node.getAttribute('list') || '');
      var list = lm ? lookup(scope, lm[1]) : null;
      var as = node.getAttribute('as') || 'item';
      (list || []).forEach(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        node.childNodes.forEach(function (c) { build(c, s, out); });
      });
      return;
    }
    var el = document.createElementNS(node.namespaceURI, tag);
    for (var a = 0; a < node.attributes.length; a++) {
      var at = node.attributes[a], name = at.name, val = at.value;
      if (name.indexOf('hint-') === 0) continue;
      var w = WHOLE.exec(val);
      if (name.indexOf('on') === 0) {
        if (w) { var fn = lookup(scope, w[1]); if (typeof fn === 'function') el.addEventListener(name.slice(2), fn); }
        continue;
      }
      if (w) { var v = lookup(scope, w[1]); if (v === false || v == null) continue; el.setAttribute(name, v === true ? '' : String(v)); }
      else el.setAttribute(name, interp(val, scope));
    }
    var src = tag === 'template' ? node.content : node;
    src.childNodes.forEach(function (c) { build(c, scope, el); });
    out.appendChild(el);
  }
  window.DCLogic = function DCLogic(props) { this.props = props || {}; this.state = {}; };
  window.DCLogic.prototype.setState = function (patch) {
    Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch);
    this.__render && this.__render();
  };
  window.DCLogic.prototype.forceUpdate = function () { this.__render && this.__render(); };
  window.DCmount = function (Component) {
    var tpl = document.getElementById('dc-template');
    var root = document.getElementById('dc-root');
    var inst = new Component({});
    inst.__render = function () {
      var vals = inst.renderVals ? inst.renderVals() : {};
      var frag = document.createDocumentFragment();
      tpl.content.childNodes.forEach(function (c) { build(c, vals, frag); });
      root.replaceChildren(frag);
    };
    inst.__render();
    if (inst.componentDidMount) inst.componentDidMount();
  };
})();
