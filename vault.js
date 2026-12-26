export class PromptVault {
  constructor(snippets = []) {
    this.snippets = snippets;
  }
  add({ id, title, tag, content }) {
    this.snippets.push({ id, title, tag, content, updatedAt: new Date().toISOString() });
  }
  search(query) {
    const q = query.toLowerCase().trim();
    return this.snippets.filter(
      (s) => s.title.toLowerCase().includes(q) || s.tag.toLowerCase().includes(q) || s.content.toLowerCase().includes(q)
    );
  }
  exportJSON() {
    return JSON.stringify(this.snippets, null, 2);
  }
}
