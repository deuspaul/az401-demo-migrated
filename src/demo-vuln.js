// DEMO FIXTURE (AZ-401 Lab 6) — intentionally vulnerable code for CodeQL/Dependabot demonstration only.
// Do not use in production. Remove after the course.
const { exec } = require('child_process');

// CodeQL: js/command-line-injection — user input flows into a shell command.
function listFiles(req, res) {
  exec('ls ' + req.query.dir, (err, stdout) => res.send(stdout));
}

// CodeQL: js/polynomial-redos — regex with polynomial backtracking on untrusted input.
function isValidTag(tag) {
  return /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]+$/.test(tag);
}

module.exports = { listFiles, isValidTag };
