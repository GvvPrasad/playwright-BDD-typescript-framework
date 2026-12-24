Module.exports = {
  default: {
    // Specifies which supporting files Cucumber should load before executing scenarios
    require: [
        "src/step-definitions/**/*.ts",
        "src/hooks/**/*.ts"
    ],
    // Specifies where Cucumber feature files are located
    paths: ["features/**/*.feature"],
    requiedModule: ["ts-node/register"],
    // Specifies the output format of test execution
    format: [
        "progress-bar",
        "html:reports/cucumber-report.html"
    ],
    // Suppresses Cucumber's message about publishing reports to its online report service
    publishQuiet: true
  },
};
