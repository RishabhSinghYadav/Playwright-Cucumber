module.exports = {
  default: [
    'features/**/*.feature',
    '--require-module', '@babel/register',
    '--require', 'support/world.js',
    '--require', 'step-definitions/**/*.js',
    '--format', 'html:reports/cucumber-report.html'
  ]
};
