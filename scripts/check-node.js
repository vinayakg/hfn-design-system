const major = Number(process.versions.node.split('.')[0]);

if (major < 20) {
  console.error(`
 @hfn-uicore/core requires Node.js 20 or higher.

Detected Node version: ${process.version}

Please upgrade Node.js:
  • nvm install 20
  • nvm use 20
  • or update via your Node manager

Installation aborted.
`);
  process.exit(1);
}
