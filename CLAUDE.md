# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the Claude CSS Refactor Tools project - a comprehensive toolkit for converting CSS utility classes to semantic, maintainable classes using Claude Code. The project provides hooks, slash commands, and sub-agents for detecting and refactoring utility class patterns.

## Development Commands

### Installation and Setup
```bash
# Cross-platform installation
node scripts/setup.js
npm run install-tools

# Platform-specific installation
./scripts/install.sh          # Unix/Linux/macOS  
./scripts/install.ps1         # Windows PowerShell
```

### Testing and Validation
```bash
npm test                      # Run validation tests
```

### Other Commands
```bash
npm run lint                  # Run linting (currently placeholder)
npm run release               # Run release process (currently placeholder)
```

## Architecture

### Core Components
- **scripts/setup.js**: Main entry point and cross-platform installer
- **docs/**: Documentation including configuration, usage examples, and contributing guidelines
- **tests/validation.js**: Test validation system

### Project Structure
```
├── .claude/                  # Claude Code configuration directory
├── scripts/                  # Installation and setup scripts
│   ├── setup.js             # Main installer (Node.js)
│   ├── install.sh           # Unix/Linux/macOS installer
│   └── install.ps1          # Windows PowerShell installer
├── docs/                     # Documentation
│   ├── configuration.md     # Hook configuration
│   ├── usage-examples.md    # Usage examples
│   ├── installation.md      # Installation guide
│   └── contributing.md      # Contributing guidelines
└── tests/                    # Test files
    └── validation.js         # Validation tests
```

## Key Features

### Tools Provided
1. **Slash Command**: `/refactor-css` - Manual refactoring with intelligent file targeting
2. **Sub-Agent**: `@css-refactor-agent` - Specialized AI agent for CSS analysis and refactoring  
3. **Auto-Detection Hook** - Monitors file changes and provides real-time feedback

### Configuration
Hook configuration is stored in `.claude/hooks/css-refactor-hook.js` with settings for:
- `utilityThreshold`: Number of utility classes before warning (default: 3)
- `patternThreshold`: Pattern repetition threshold (default: 2) 
- `extensions`: Supported file extensions (['.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.html'])

## Framework Support
- React, Vue, Svelte, and vanilla HTML/CSS
- Preserves responsive utilities and interactive states
- Generates semantic kebab-case class names (no BEM notation)

## Development Notes
- Node.js >= 14.0.0 required
- npm >= 6.0.0 required
- Main entry point: `scripts/setup.js`
- Binary command: `claude-css-refactor`