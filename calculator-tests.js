(function () {
  const tests = [];

  function assertClose(name, actual, expected, tolerance) {
    const passed = Math.abs(actual - expected) <= tolerance;
    tests.push({ name, passed, actual, expected });
  }

  assertClose("Préstamo 12000 EUR, 6% TAE, 48 meses", calculateLoanPayment(12000, 0.06, 48), 280.95, 0.02);
  assertClose("Préstamo cero intereses", calculateLoanPayment(1200, 0, 12), 100, 0.001);
  assertClose("Interés compuesto cero interés", calculateCompoundValue(1000, 100, 0, 10).total, 13000, 0.01);

  window.FINANZAS_CALCULATOR_TESTS = tests;
  console.table(tests);
})();
