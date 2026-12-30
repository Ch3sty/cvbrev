// Sajtens egen motor (src/lib/spatialV1/kropp8/motor.js) som CommonJS, så att generatorn och kontrollen prövar samma kod som ritar uppgifterna.
const { transformSync } = require('esbuild'), fs = require('fs'), path = require('path')
const kod = fs.readFileSync(path.join(__dirname, '../../src/lib/spatialV1/kropp8/motor.js'), 'utf8')
const m = { exports: {} }
new Function('module', 'exports', transformSync(kod, { format: 'cjs' }).code)(m, m.exports)
module.exports = m.exports
