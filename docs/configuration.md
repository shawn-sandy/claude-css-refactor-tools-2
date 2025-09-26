# Configuration

## Hook Configuration

Edit `.claude/hooks/css-refactor-hook.js`:

```javascript
const CONFIG = {
  utilityThreshold: 3,
  patternThreshold: 2,
  extensions: ['.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.html']
};
```