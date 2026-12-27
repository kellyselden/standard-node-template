import { describe } from './helpers/mocha.js';
import { expect } from './helpers/chai.js';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  emberInit as _emberInit,
  setUpBlueprintMocha,
} from 'ember-cli-update-test-helpers';

// `import.meta.dirname` needs Node 22.16, older than our engines floor
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const fixturesPath = path.resolve(__dirname, 'fixtures');

async function emberInit({
  args = [],
}) {
  return await _emberInit({
    args: [
      '-sn',
      ...args,
    ],
  });
}

describe(function() {
  this.timeout(5e3);

  setUpBlueprintMocha.call(this);

  it('works', async function() {
    let cwd = await emberInit({
      args: [
        '-b',
        this.blueprintPath,
        '--name',
        '@my-scope/my-project',
      ],
    });

    expect(path.join(cwd, 'README.md'))
      .to.be.a.file()
      .and.equal(path.join(fixturesPath, 'README.md'));
  });
});
