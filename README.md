# 🎨 Claude CSS Refactor Tools

> Transform utility-first CSS into semantic, maintainable classes with intelligent Claude Code tools

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-Compatible-blue.svg)](https://docs.claude.com/en/docs/claude-code)
[![Version](https://img.shields.io/badge/version-1.0.0-green.svg)](https://github.com/your-username/claude-css-refactor-tools/releases)

A comprehensive toolkit for [Claude Code](https://docs.claude.com/en/docs/claude-code) that automatically detects CSS utility class patterns and refactors them into semantic, reusable classes. Stop writing `class="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg"` and start using meaningful class names like `primary-button`.

## ✨ Features

- **🔍 Automatic Detection** - Hooks that warn you about utility class accumulation during development
- **⚡ Manual Refactoring** - Slash commands for on-demand CSS optimization  
- **🤖 Intelligent Analysis** - Sub-agents that understand context and provide smart suggestions
- **📁 Context-Aware** - Works seamlessly with files in conversation context and selected code
- **🎯 Framework Support** - React, Vue, Svelte, and vanilla HTML/CSS
- **🎨 Semantic Naming** - Generates descriptive kebab-case class names (no BEM notation)
- **📱 Responsive-Ready** - Preserves responsive utilities and interactive states

## 🚀 Quick Start

### Prerequisites

- [Claude Code](https://docs.claude.com/en/docs/claude-code) installed and configured
- Node.js (for the hook functionality)
- A project with CSS utility classes (Tailwind CSS, etc.)

### Installation

#### Option 1: Automated Installation (Recommended)

```bash
# Clone and install
git clone https://github.com/your-username/claude-css-refactor-tools.git
cd claude-css-refactor-tools

# Run the installer (choose your platform)
./scripts/install.sh          # Unix/Linux/macOS
# or
./scripts/install.ps1         # Windows PowerShell  
# or
node scripts/setup.js         # Cross-platform
```

## 🛠️ Tools Included

### 1. Slash Command: `/refactor-css`

Manual refactoring with intelligent file targeting.

### 2. Sub-Agent: `@css-refactor-agent`

Specialized AI agent for comprehensive CSS analysis and refactoring.

### 3. Auto-Detection Hook

Monitors file changes and provides real-time feedback about utility class patterns.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.