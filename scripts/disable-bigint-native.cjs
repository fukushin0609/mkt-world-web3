const fs = require('node:fs');
const path = require('node:path');

const root = path.dirname(
  require.resolve('bigint-buffer/package.json')
);

function clean(dir) {
  for (const entry of fs.readdirSync(dir, {
    withFileTypes: true
  })) {
    const p = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      clean(p);
    } else if (entry.name.endsWith('.node')) {
      fs.unlinkSync(p);
    }
  }
}

clean(root);
console.log('BIGINT NATIVE DISABLED');
