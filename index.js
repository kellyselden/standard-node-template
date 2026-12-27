import pkg from './package.json' with { type: 'json' };

const { name } = pkg;

function locals(options) {
  let { name } = options.entity;

  let encodedName = encodeURIComponent(name);

  return {
    name,
    encodedName,
  };
}

export {
  locals,
  name,
};
