# Prompt Vault Lite

A lightweight JavaScript utility to store, tag, search, and export reusable AI prompts and system instruction snippets as JSON.

## How to Use
Import the `PromptVault` class from `vault.js` into your JS/Node module:

```js
import { PromptVault } from './vault.js';

const vault = new PromptVault();
vault.add({ id: '1', title: 'Code Review', tag: 'dev', content: 'Review for bugs and edge cases.' });
console.log(vault.search('code'));
console.log(vault.exportJSON());
