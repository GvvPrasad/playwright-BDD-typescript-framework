## path
- The Path module is a built-in Node.js module that provides tools for handling and transforming file paths across different operating systems.
- Windows uses backslashes (\) and POSIX systems (Linux, macOS) use forward slashes (/), the Path module helps write cross-platform code that works correctly on any system.
-  `__dirname` and `__filename` are special variables available in CommonJS modules that provide the directory name and file name of the current module

## cucumber keywords
|Keyword|Explanation|
|---|---|
|Feature|Describes a high-level functionality or feature of the application being tested|
|Rule|Represents a specific business rule that the feature must follow|
|Background|Defines common preconditions that execute before every scenario within a Feature or Rule|
|Scenario Outline|Defines a parameterized scenario that executes multiple times using different sets of data|
|Scenario|Defines an individual test case describing a particular behaviour.|
|Given|Describes the initial context or preconditions required for a scenario|
|When|Describes the action or event performed by the user|
|Then|Describes the expected outcome or result after an action|
|And|Adds another step to the preceding Given, When, or Then step|
|But|Adds a contrasting or negative-condition step to the preceding step|
|Examples|Provides the test data used by a Scenario Outline|