# Framweork setup

|Commands|Description|
|---|---|
|`npm init -y`|used to initialize a new Node.js project by creating a `package.json` ,'-y' created with default values|
|`npm init playwright@latest`|sets up a complete end-to-end testing project using the latest version|
|`npm install @cucumber/cucumber --save-dev`| It allows to write and run automated tests based on Behavior-Driven Development|
|`npm install dotenv`|loads environment variables from a `.env` file into `process.env`|
|`npm install cross-env --save-dev`|can set and use environment variables consistently across Windows, macOS, and Linux|
|`npm install -D ts-node typescript`||

# Folder structure
- Create features folder
- create src folder
- create cucumber.js file in root

# cucumber.js
The `cucumber.js` file is a configuration file that tells Cucumber how to execute tests.
- Where your feature files are located.
- Where your step definitions are located.
- Which programming language and modules to load.
- How to execute the scenarios.
- Whether to generate test reports.

# Configuration management
Its a configuration file which use `dotenv` package to load values from `.env` files 

# package.jsson
- Update the script object with `"test": "cucumber-js"`
- `test` is the script name, `cucumber-js` is the cucumber command line runner
- when we use `npm run test` all the cucumber test will be executed

# World
World in Cucumber is a shared storage area that allows you to share data and objects between different step definitions within the same scenario.
we commonly use World to store:
- Browser instance.
- Browser context.
- Page object.
- Test data.
- Other objects that need to be accessed by multiple step definitions.

|Code|Explanation|
|---|---|
|extends World|Inherits Cucumber's built-in World functionality.|
|CustomWorld|Our own customized World class.|
|browser!: Browser|Stores the Playwright browser object.|
|context!: BrowserContext|Stores the browser context.|
|page!: Page|Stores the Playwright page object|
|super(options)|Calls the parent World constructor.|
|setWorldConstructor(CustomWorld)|Tells Cucumber to use our custom World class|
|IWorldOptions|TypeScript interface, it describe what data cucumber is sending|

Pass the `CustomWorld` object from cucumber world to hook using `this.` so that no need to creating page, browsercontext objects.

_NOTE:_ `!` indicates values will be assign later.

# tsconfig.json
tells the compiler which files to include and how to turn them into JavaScript 