'use strict'

// Address of the API, baked into the bundle at build time:
//   API_URL=https://example.com/api/ npm run build
const apiUrl = process.env.API_URL || 'http://127.0.0.1:8000/api/'

module.exports = {
  NODE_ENV: '"production"',
  API: JSON.stringify(apiUrl.replace(/\/*$/, '/'))
}
