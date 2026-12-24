// Shows every "Nexaagen" in page text in the logo's gold, bold style.
//
// The name appears in hundreds of strings (pages, data files, alt-free copy), so
// instead of editing each one this wraps matches in the rendered page. React
// still owns its original text nodes: each wrapped node is remembered, kept in
// sync when React changes its text, and removed or moved correctly when React
// removes or moves it.

const BRAND = /nexa{1,2}gen/gi;
const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'INPUT', 'SELECT', 'OPTION', 'TITLE', 'CODE', 'PRE', 'svg', 'SVG']);
const WRAP_ATTR = 'data-brand-wrap';

// original React text node -> wrapper element shown in its place
const wrapped = new WeakMap();
let observer;

const parseColor = (value) => {
  const m = value && value.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = 1] = m[1].split(',').map((n) => parseFloat(n));
  return { r, g, b, a };
};
const luminance = ({ r, g, b }) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const isGold = ({ r, g, b }) => r > 170 && g > 120 && b < 140 && r - b > 70;

// Nearest solid or gradient background behind the text.
function backgroundOf(el) {
  for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
    const style = getComputedStyle(node);
    if (style.backgroundImage && style.backgroundImage.includes('gradient')) {
      const first = parseColor(style.backgroundImage);
      if (first) return first;
    }
    const bg = parseColor(style.backgroundColor);
    if (bg && bg.a > 0.5) return bg;
  }
  return { r: 255, g: 255, b: 255, a: 1 };
}

function shouldSkip(el) {
  for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
    if (SKIP_TAGS.has(node.tagName)) return true;
    if (node.isContentEditable || node.hasAttribute('data-no-brand')) return true;
    if (node.classList && (node.classList.contains('brand-word') || node.classList.contains('font-brandLogo'))) return true;
  }
  return false;
}

// Matches that are part of an email address or web address are left alone.
function brandMatches(text) {
  const out = [];
  BRAND.lastIndex = 0;
  let m;
  while ((m = BRAND.exec(text))) {
    const before = text[m.index - 1] || '';
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 5).toLowerCase();
    if (before === '@' || before === '.' || before === '/' || after.startsWith('.com') || after.startsWith('.in')) continue;
    out.push({ index: m.index, word: m[0] });
  }
  return out;
}

function buildPieces(wrapper, text, variant) {
  wrapper.textContent = '';
  let last = 0;
  for (const { index, word } of brandMatches(text)) {
    if (index > last) wrapper.appendChild(document.createTextNode(text.slice(last, index)));
    const span = document.createElement('span');
    span.className = `brand-word brand-word--${variant}`;
    span.textContent = 'nexaagen';
    wrapper.appendChild(span);
    last = index + word.length;
  }
  if (last < text.length) wrapper.appendChild(document.createTextNode(text.slice(last)));
}

function variantFor(el) {
  const bg = backgroundOf(el);
  if (isGold(bg)) return null; // gold on gold would be unreadable: leave as is
  return luminance(bg) < 0.5 ? 'dark' : 'light';
}

function processTextNode(textNode) {
  const parent = textNode.parentNode;
  if (!parent || parent.nodeType !== 1) return;
  if (parent.hasAttribute(WRAP_ATTR)) return;
  if (!brandMatches(textNode.data).length || shouldSkip(parent)) return;
  const variant = variantFor(parent);
  if (!variant) return;

  const wrapper = document.createElement('span');
  wrapper.setAttribute(WRAP_ATTR, '');
  wrapper.dataset.variant = variant;
  buildPieces(wrapper, textNode.data, variant);
  parent.replaceChild(wrapper, textNode);
  wrapped.set(textNode, wrapper);
  observer.observe(textNode, { characterData: true });
}

function processTree(root) {
  if (root.nodeType === 3) return processTextNode(root);
  if (root.nodeType !== 1 || root.hasAttribute(WRAP_ATTR) || shouldSkip(root)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(processTextNode);
}

// Keep React's DOM operations working on text nodes that were swapped for a wrapper.
function patchDomForReact() {
  const proto = Node.prototype;
  const origRemove = proto.removeChild;
  const origInsert = proto.insertBefore;
  const origAppend = proto.appendChild;

  const release = (node) => {
    const wrapper = wrapped.get(node);
    if (!wrapper) return;
    wrapped.delete(node);
    if (wrapper.parentNode) origRemove.call(wrapper.parentNode, wrapper);
  };

  proto.removeChild = function removeChild(child) {
    if (child && child.parentNode !== this && wrapped.has(child)) {
      release(child);
      return child;
    }
    return origRemove.call(this, child);
  };

  proto.insertBefore = function insertBefore(node, ref) {
    if (ref && ref.parentNode !== this && wrapped.has(ref)) {
      const wrapper = wrapped.get(ref);
      ref = wrapper.parentNode === this ? wrapper : null;
    }
    if (node && wrapped.has(node)) release(node);
    return origInsert.call(this, node, ref);
  };

  proto.appendChild = function appendChild(node) {
    if (node && wrapped.has(node)) release(node);
    return origAppend.call(this, node);
  };
}

export function initBrandHighlight() {
  if (typeof window === 'undefined' || observer) return;
  patchDomForReact();

  let queue = new Set();
  let scheduled = false;
  const flush = () => {
    scheduled = false;
    const items = queue;
    queue = new Set();
    items.forEach((node) => node.isConnected && processTree(node));
  };
  const enqueue = (node) => {
    queue.add(node);
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  };

  observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'characterData') {
        const wrapper = wrapped.get(m.target);
        if (wrapper) {
          // React changed the text of a wrapped node: redraw the wrapper.
          if (brandMatches(m.target.data).length) buildPieces(wrapper, m.target.data, wrapper.dataset.variant);
          else wrapper.textContent = m.target.data;
        } else if (m.target.isConnected) {
          enqueue(m.target);
        }
      } else {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 1 && n.hasAttribute(WRAP_ATTR)) return;
          enqueue(n);
        });
      }
    }
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  enqueue(document.body);
}
