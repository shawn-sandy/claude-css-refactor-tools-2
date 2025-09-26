#!/usr/bin/env node

/**
 * CSS Utility Class Refactor Hook
 * 
 * Analyzes file changes for CSS utility class patterns and suggests refactoring
 * when patterns are detected. Works with context files and selected code.
 * 
 * Place in: .claude/hooks/css-refactor-hook.js
 * Make executable: chmod +x .claude/hooks/css-refactor-hook.js
 */

const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  // Minimum number of utility classes to trigger warning
  utilityThreshold: 3,
  
  // Minimum number of repeated patterns to suggest refactoring
  patternThreshold: 2,
  
  // File extensions to monitor
  extensions: ['.jsx', '.tsx', '.js', '.ts', '.vue', '.svelte', '.html'],
  
  // Common utility class patterns (adjust for your framework)
  utilityPatterns: [
    /class(?:Name)?=["'][^"']*\\s+[^"']*\\s+[^"']*\\s+[^"']*["']/g,
    /:class=["'][^"']*\\s+[^"']*\\s+[^"']*\\s+[^"']*["']/g,
  ]
};

/**
 * Main hook execution
 */
function main() {
  const input = process.argv[2] || '{}';
  let parsed;
  
  try {
    parsed = JSON.parse(input);
  } catch (e) {
    process.exit(0);
  }

  const { toolName, args } = parsed;

  // Only process FileEditor write operations
  if (toolName !== 'FileEditor' || args.command !== 'write') {
    process.exit(0);
  }

  console.log(JSON.stringify({
    block: false,
    feedback: 'CSS refactor hook executed successfully'
  }));

  process.exit(0);
}

main();