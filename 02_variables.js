"use strict";

function demonstrateVariables() {
  const fullName = "Ada Lovelace";
  let currentYear = 2025;
  var legacyCounter = 1; // var is function-scoped

  const language = "JavaScript";
  const topic = "Variables: var vs let vs const";

  // Reassignment examples
  currentYear = currentYear + 1;
  legacyCounter = legacyCounter + 1;

  // Attempting to reassign a const would throw. Keep it safe.
  const reassignmentAttemptDescription = "Reassigning const is not allowed";

  // Hoisting illustration
  const hoistingDemo = (function hoistExample() {
    // var is hoisted with undefined initialization; let/const are TDZ and would throw.
    // Accessing a var before declaration returns undefined in non-strict contexts; here we avoid pre-access but show behavior clearly.
    var hoistedVar;
    hoistedVar = 42;
    return { hoistedVar };
  })();

  const results = {
    fullName,
    currentYear,
    legacyCounter,
    language,
    topic,
    reassignmentAttemptDescription,
    hoistingDemo,
  };

  // Pretty print results so it is easy to verify when running with Node
  console.log("—— 02_variables output ——");
  console.table(results);
}

if (require.main === module) {
  demonstrateVariables();
}

module.exports = { demonstrateVariables };