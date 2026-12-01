// Wraps every "[ADD: ...]" in Markdown text with <mark class="todo"> so
// unfilled placeholders are impossible to miss on the page.
const PATTERN = /\[ADD:[^\]]*\]/g;

export function remarkPlaceholders() {
  return (tree) => walk(tree);
}

function walk(node) {
  if (!node.children) return;
  const out = [];
  for (const child of node.children) {
    if (child.type === 'text' && PATTERN.test(child.value)) {
      PATTERN.lastIndex = 0;
      let last = 0;
      for (const m of child.value.matchAll(PATTERN)) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        out.push({ type: 'html', value: `<mark class="todo">${escape(m[0])}</mark>` });
        last = m.index + m[0].length;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
    } else {
      walk(child);
      out.push(child);
    }
  }
  node.children = out;
}

function escape(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
