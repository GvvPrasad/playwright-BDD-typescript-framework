## Framweork setup

|Commands|Description|
|---|---|
|`npm init -y`|used to initialize a new Node.js project by creating a `package.json` ,'-y' created with default values|
|`npm init playwright@latest`|sets up a complete end-to-end testing project using the latest version|
|`npm install dotenv`|loads environment variables from a `.env` file into `process.env`|
|`npm install cross-env --save-dev`|can set and use environment variables consistently across Windows, macOS, and Linux|
|`npm install -D playwright-bdd`|to run Behavior-Driven Development (BDD) tests written in Gherkin syntax directly on the native Playwright test runner|

<br/>

## Folder structure
- Create features folder
- create src folder
- create cucumber.js file in root

<br/>

## Configuration management
Its a configuration file which use `dotenv` package to load values from `.env` files 

<br/>

## tsconfig.json
tells the compiler which files to include and how to turn them into JavaScript 