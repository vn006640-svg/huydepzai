import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateDaniellPotential,
  calculateMassChanges,
  calculateCellPotential,
  evaluateDiyCircuit,
  calculateQuizScore
} from './electrochem.ts';

test('Daniell cell standard potential at 1.0M is approximately 1.10V', () => {
  const potential = calculateDaniellPotential(1.0, 1.0, 25);
  assert.equal(potential, 1.10);
});

test('Daniell cell potential obeys Nernst equation when concentrations differ', () => {
  // If [Zn2+] = 0.01M and [Cu2+] = 1.0M, Q = 0.01/1.0 = 10^-2
  // E = 1.10 - (0.05916/2) * (-2) = 1.10 + 0.05916 = ~1.159V
  const higherPotential = calculateDaniellPotential(0.01, 1.0, 25);
  assert.ok(higherPotential > 1.14 && higherPotential < 1.17);

  // If [Zn2+] = 1.0M and [Cu2+] = 0.01M, potential drops
  const lowerPotential = calculateDaniellPotential(1.0, 0.01, 25);
  assert.ok(lowerPotential < 1.06 && lowerPotential > 1.03);
});

test('Faraday electrolysis mass changes calculate correctly', () => {
  // 1 Amp for 96485.33 seconds (1 Faraday of electrons = 1 mole e-)
  // Since n=2, 0.5 moles of Zn dissolves and 0.5 moles of Cu deposits
  // Zn: 0.5 * 65.38 = 32.69 g = 32690 mg
  // Cu: 0.5 * 63.55 = 31.775 g = 31775 mg
  const result = calculateMassChanges(1.0, 9648.533); // 0.1 Faraday
  assert.ok(result.zincLostMg > 3200 && result.zincLostMg < 3350);
  assert.ok(result.copperGainedMg > 3100 && result.copperGainedMg < 3250);
});

test('Cell potential calculation computes cathode - anode', () => {
  // Zn (-0.76) and Cu (+0.34)
  assert.equal(calculateCellPotential(-0.76, 0.34), 1.10);
  // Mg (-2.37) and Cu (+0.34)
  assert.equal(calculateCellPotential(-2.37, 0.34), 2.71);
});

test('DIY circuit evaluation correctly assesses LED threshold', () => {
  // Single Zn-Cu cell with lemon juice and Red LED (1.8V nominal)
  // Single cell gives 1.10V Voc, which is < 1.6V min, so should be off
  const singleCell = evaluateDiyCircuit({
    anodeId: 'zn',
    cathodeId: 'cu',
    electrolyteId: 'lemon',
    loadId: 'led_red',
    numCellsInSeries: 1
  });
  assert.equal(singleCell.state, 'off');
  assert.equal(singleCell.brightnessPercent, 0);

  // 2 cells in series: Voc = 2.20V. With internal resistance, terminal voltage is in working range
  const dualCell = evaluateDiyCircuit({
    anodeId: 'zn',
    cathodeId: 'cu',
    electrolyteId: 'saltwater',
    loadId: 'led_red',
    numCellsInSeries: 2
  });
  assert.ok(dualCell.state === 'dim' || dualCell.state === 'bright');
  assert.ok(dualCell.brightnessPercent > 0);
});

test('Quiz scoring computes accurate counts and percentages', () => {
  const correctAnswers = { 1: 2, 2: 0, 3: 1, 4: 3 };
  const userAnswersPass = { 1: 2, 2: 0, 3: 1, 4: 0 }; // 3/4 = 75%
  const resultPass = calculateQuizScore(userAnswersPass, correctAnswers);
  assert.equal(resultPass.score, 3);
  assert.equal(resultPass.total, 4);
  assert.equal(resultPass.percentage, 75);
  assert.equal(resultPass.isPassed, true);
});
