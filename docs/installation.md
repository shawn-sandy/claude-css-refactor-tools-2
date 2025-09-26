# Installation Guide

## Prerequisites
- Claude Code installed
- Node.js 14+

## Quick Installation

```bash
git clone https://github.com/your-username/claude-css-refactor-tools.git
cd claude-css-refactor-tools
./scripts/install.sh
```

## Manual Installation

1. Copy .claude/ directory to your project root
2. Make hook executable: `chmod +x .claude/hooks/css-refactor-hook.js`
3. Register hook in Claude Code using `/hooks`