/**
 * Electrochemical calculation utilities for Pin Điện - Charge the Earth
 * Covers standard potentials, Nernst equation, Faraday electrolysis mass changes,
 * and DIY battery circuit loads.
 */

export const FARADAY_CONSTANT = 96485.33; // C/mol
export const GAS_CONSTANT = 8.31446; // J/(mol*K)
export const STANDARD_TEMP_K = 298.15; // 25°C

export const MOLAR_MASS_ZN = 65.38; // g/mol
export const MOLAR_MASS_CU = 63.55; // g/mol

export interface ElectrodeMaterial {
  id: string;
  nameVi: string;
  nameEn: string;
  symbol: string;
  standardPotential: number; // in Volts vs SHE
  role: 'anode' | 'cathode' | 'both';
  descriptionVi: string;
  descriptionEn: string;
}

export const ELECTRODE_MATERIALS: ElectrodeMaterial[] = [
  {
    id: 'mg',
    nameVi: 'Magie (Mg)',
    nameEn: 'Magnesium (Mg)',
    symbol: 'Mg',
    standardPotential: -2.37,
    role: 'anode',
    descriptionVi: 'Kim loại hoạt động rất mạnh, thế điện cực rất âm (-2.37V), tạo điện thế cao.',
    descriptionEn: 'Highly reactive metal with strongly negative standard potential (-2.37V).'
  },
  {
    id: 'al',
    nameVi: 'Nhôm (Al)',
    nameEn: 'Aluminum (Al)',
    symbol: 'Al',
    standardPotential: -1.66,
    role: 'anode',
    descriptionVi: 'Hoạt động mạnh (-1.66V), nhẹ, có màng oxide tự nhiên bảo vệ.',
    descriptionEn: 'Reactive (-1.66V), lightweight, forms natural protective oxide film.'
  },
  {
    id: 'zn',
    nameVi: 'Kẽm (Zn)',
    nameEn: 'Zinc (Zn)',
    symbol: 'Zn',
    standardPotential: -0.76,
    role: 'anode',
    descriptionVi: 'Vật liệu cực âm kinh điển (-0.76V), oxy hóa đều đặn trong pin Daniell & pin kiềm.',
    descriptionEn: 'Classic anode material (-0.76V), oxidizes reliably in Daniell & alkaline cells.'
  },
  {
    id: 'fe',
    nameVi: 'Sắt (Fe)',
    nameEn: 'Iron (Fe)',
    symbol: 'Fe',
    standardPotential: -0.44,
    role: 'anode',
    descriptionVi: 'Thế điện cực âm vừa phải (-0.44V), phổ biến và chi phí thấp.',
    descriptionEn: 'Moderate negative potential (-0.44V), highly abundant and cheap.'
  },
  {
    id: 'cu',
    nameVi: 'Đồng (Cu)',
    nameEn: 'Copper (Cu)',
    symbol: 'Cu',
    standardPotential: 0.34,
    role: 'cathode',
    descriptionVi: 'Cực dương kinh điển (+0.34V), dẫn điện xuất sắc, ion Cu2+ dễ khử.',
    descriptionEn: 'Classic cathode (+0.34V), high electrical conductivity, easily reduced Cu2+ ions.'
  },
  {
    id: 'c',
    nameVi: 'Graphite / Than chì (C)',
    nameEn: 'Graphite / Carbon (C)',
    symbol: 'C',
    standardPotential: 0.40,
    role: 'cathode',
    descriptionVi: 'Trơ về mặt hóa học (+0.40V hiệu dụng), dẫn điện tốt, làm cực thu nhận electron.',
    descriptionEn: 'Chemically inert (+0.40V effective), conductive current collector for electron reduction.'
  },
  {
    id: 'ag',
    nameVi: 'Bạc (Ag)',
    nameEn: 'Silver (Ag)',
    symbol: 'Ag',
    standardPotential: 0.80,
    role: 'cathode',
    descriptionVi: 'Kim loại quý (+0.80V), thế khử cao, tạo điện áp tế bào rất cao.',
    descriptionEn: 'Noble metal (+0.80V), high reduction potential, produces superior cell voltage.'
  },
  {
    id: 'au',
    nameVi: 'Vàng (Au)',
    nameEn: 'Gold (Au)',
    symbol: 'Au',
    standardPotential: 1.50,
    role: 'cathode',
    descriptionVi: 'Cực kỳ trơ (+1.50V), thế khử vượt trội nhưng chi phí rất đắt.',
    descriptionEn: 'Extremely inert (+1.50V), highest standard reduction potential, expensive.'
  }
];

export interface ElectrolyteSolution {
  id: string;
  nameVi: string;
  nameEn: string;
  chemicalFormula: string;
  internalResistanceOhms: number;
  descriptionVi: string;
  descriptionEn: string;
}

export const ELECTROLYTE_SOLUTIONS: ElectrolyteSolution[] = [
  {
    id: 'lemon',
    nameVi: 'Nước chanh (Axit citric)',
    nameEn: 'Lemon Juice (Citric Acid)',
    chemicalFormula: 'C6H8O7 ~5%',
    internalResistanceOhms: 22,
    descriptionVi: 'Chứa axit citric hữu cơ tự nhiên, nồng độ ion H+ tạo dung dịch điện ly an toàn tại nhà.',
    descriptionEn: 'Natural organic citric acid providing safe H+ ions for home experiments.'
  },
  {
    id: 'vinegar',
    nameVi: 'Giấm ăn (Axit axetic)',
    nameEn: 'Vinegar (Acetic Acid)',
    chemicalFormula: 'CH3COOH ~5%',
    internalResistanceOhms: 28,
    descriptionVi: 'Axit axetic yếu, phân ly thuận nghịch giải phóng proton H+.',
    descriptionEn: 'Weak acetic acid yielding reversible dissociation and free mobile ions.'
  },
  {
    id: 'saltwater',
    nameVi: 'Nước muối ăn bão hòa',
    nameEn: 'Saturated Saltwater (NaCl)',
    chemicalFormula: 'NaCl 1.0 M',
    internalResistanceOhms: 12,
    descriptionVi: 'Dung dịch điện ly mạnh phân ly hoàn toàn thành ion Na+ và Cl-, độ dẫn điện tốt.',
    descriptionEn: 'Strong electrolyte completely dissociating into Na+ and Cl- with low resistance.'
  },
  {
    id: 'cuso4',
    nameVi: 'Dung dịch Đồng(II) sunfat',
    nameEn: 'Copper(II) Sulfate Solution',
    chemicalFormula: 'CuSO4 1.0 M',
    internalResistanceOhms: 8,
    descriptionVi: 'Dung dịch điện ly chuẩn dùng trong pin Daniell, ion Cu2+ tham gia trực tiếp phản ứng khử.',
    descriptionEn: 'Standard solution in Daniell cells where Cu2+ ions directly undergo cathodic reduction.'
  },
  {
    id: 'koh',
    nameVi: 'Dung dịch Kali hydroxit (Pin kiềm)',
    nameEn: 'Potassium Hydroxide (Alkaline)',
    chemicalFormula: 'KOH 2.0 M',
    internalResistanceOhms: 4,
    descriptionVi: 'Dung dịch bazơ mạnh có độ linh động ion rất cao, dùng trong pin kiềm công nghiệp.',
    descriptionEn: 'Strong alkaline base with superior ionic mobility, used in industrial batteries.'
  }
];

export interface CircuitLoad {
  id: string;
  nameVi: string;
  nameEn: string;
  minVoltage: number;
  nominalVoltage: number;
  maxVoltage: number;
  loadResistanceOhms: number;
  descriptionVi: string;
  descriptionEn: string;
}

export const CIRCUIT_LOADS: CircuitLoad[] = [
  {
    id: 'led_red',
    nameVi: 'Đèn LED Đỏ (1.8V)',
    nameEn: 'Red LED (1.8V)',
    minVoltage: 1.6,
    nominalVoltage: 2.0,
    maxVoltage: 2.6,
    loadResistanceOhms: 80,
    descriptionVi: 'Cần điện thế tối thiểu ~1.6V - 1.8V để phát sáng rực rỡ.',
    descriptionEn: 'Requires min ~1.6V - 1.8V forward threshold to emit bright red light.'
  },
  {
    id: 'led_blue',
    nameVi: 'Đèn LED Xanh dương (3.0V)',
    nameEn: 'Blue LED (3.0V)',
    minVoltage: 2.8,
    nominalVoltage: 3.2,
    maxVoltage: 3.8,
    loadResistanceOhms: 120,
    descriptionVi: 'Cần năng lượng photon cao hơn, điện thế mở diode tối thiểu ~2.8V.',
    descriptionEn: 'Higher bandgap energy, requires at least ~2.8V forward bias.'
  },
  {
    id: 'buzzer',
    nameVi: 'Còi chíp mini (1.5V)',
    nameEn: 'Mini Buzzer (1.5V)',
    minVoltage: 1.2,
    nominalVoltage: 1.5,
    maxVoltage: 3.0,
    loadResistanceOhms: 60,
    descriptionVi: 'Cần tối thiểu 1.2V để phát ra âm thanh bíp điện hóa.',
    descriptionEn: 'Requires minimum 1.2V to generate audible electrochemical sound.'
  },
  {
    id: 'motor',
    nameVi: 'Mô tơ điện mini (2.0V)',
    nameEn: 'Mini DC Motor (2.0V)',
    minVoltage: 1.5,
    nominalVoltage: 2.5,
    maxVoltage: 4.5,
    loadResistanceOhms: 40,
    descriptionVi: 'Cần dòng điện lớn hơn và điện thế từ 1.5V để quay cánh quạt.',
    descriptionEn: 'Needs higher current draw and at least 1.5V to spin propeller.'
  }
];

/**
 * Calculate Daniell cell theoretical potential using Nernst equation:
 * E = E° - (RT / nF) * ln([Zn2+] / [Cu2+])
 * At 25°C: E = 1.10 - (0.05916 / 2) * log10([Zn2+] / [Cu2+])
 */
export function calculateDaniellPotential(
  znConcentration: number,
  cuConcentration: number,
  temperatureC = 25
): number {
  const safeZn = Math.max(0.001, znConcentration);
  const safeCu = Math.max(0.001, cuConcentration);
  const tempK = temperatureC + 273.15;
  const standardPotential = 1.10; // Zn-Cu Daniell standard cell voltage
  const n = 2; // 2 electrons transferred

  // Nernst constant factor: (R * T) / (n * F)
  const nernstFactor = (GAS_CONSTANT * tempK) / (n * FARADAY_CONSTANT);
  const reactionQuotient = safeZn / safeCu;
  const potential = standardPotential - nernstFactor * Math.log(reactionQuotient);

  return Number(potential.toFixed(3));
}

/**
 * Calculate mass changes at electrodes using Faraday's laws of electrolysis:
 * Δm = (I * t * M) / (n * F)
 * Returns values in milligrams (mg)
 */
export function calculateMassChanges(currentAmps: number, timeSeconds: number) {
  const n = 2; // 2 electrons per atom
  const chargeCoulombs = currentAmps * timeSeconds;

  const zincMassGrams = (chargeCoulombs * MOLAR_MASS_ZN) / (n * FARADAY_CONSTANT);
  const copperMassGrams = (chargeCoulombs * MOLAR_MASS_CU) / (n * FARADAY_CONSTANT);

  return {
    zincLostMg: Number((zincMassGrams * 1000).toFixed(2)),
    copperGainedMg: Number((copperMassGrams * 1000).toFixed(2)),
    chargeCoulombs: Number(chargeCoulombs.toFixed(2))
  };
}

/**
 * Calculate theoretical standard open-circuit potential of a cell
 * E°cell = E°cathode - E°anode
 */
export function calculateCellPotential(anodePotential: number, cathodePotential: number): number {
  return Number((cathodePotential - anodePotential).toFixed(2));
}

/**
 * Evaluate DIY battery circuit state with series cells and load
 */
export function evaluateDiyCircuit(params: {
  anodeId: string;
  cathodeId: string;
  electrolyteId: string;
  loadId: string;
  numCellsInSeries: number;
}) {
  const anode = ELECTRODE_MATERIALS.find((m) => m.id === params.anodeId) || ELECTRODE_MATERIALS[2];
  const cathode = ELECTRODE_MATERIALS.find((m) => m.id === params.cathodeId) || ELECTRODE_MATERIALS[4];
  const electrolyte = ELECTROLYTE_SOLUTIONS.find((e) => e.id === params.electrolyteId) || ELECTROLYTE_SOLUTIONS[0];
  const load = CIRCUIT_LOADS.find((l) => l.id === params.loadId) || CIRCUIT_LOADS[0];

  const singleCellVoc = calculateCellPotential(anode.standardPotential, cathode.standardPotential);
  const isSpontaneous = singleCellVoc > 0;

  if (!isSpontaneous) {
    return {
      isValid: false,
      singleCellVoc,
      totalVoc: 0,
      terminalVoltage: 0,
      currentMa: 0,
      state: 'error' as const,
      messageVi: 'Phản ứng không tự diễn biến: Cực âm phải có thế khử nhỏ hơn cực dương!',
      messageEn: 'Non-spontaneous cell: Anode must have lower reduction potential than cathode!',
      brightnessPercent: 0
    };
  }

  const numCells = Math.max(1, params.numCellsInSeries);
  const totalVoc = Number((singleCellVoc * numCells).toFixed(2));
  const totalInternalResistance = electrolyte.internalResistanceOhms * numCells;

  // Closed circuit current under load: I = Voc / (R_int + R_load)
  const totalResistance = totalInternalResistance + load.loadResistanceOhms;
  const currentAmps = totalVoc / totalResistance;
  const currentMa = Number((currentAmps * 1000).toFixed(1));

  // Terminal voltage delivered across load: V_load = I * R_load
  const terminalVoltage = Number((currentAmps * load.loadResistanceOhms).toFixed(2));

  let state: 'off' | 'dim' | 'bright' | 'burnout' = 'off';
  let brightnessPercent = 0;
  let messageVi = '';
  let messageEn = '';

  if (terminalVoltage < load.minVoltage) {
    state = 'off';
    brightnessPercent = 0;
    messageVi = `Điện áp đóng mạch (${terminalVoltage}V) chưa đủ ngưỡng tối thiểu (${load.minVoltage}V). Hãy ghép thêm tế bào nối tiếp!`;
    messageEn = `Terminal voltage (${terminalVoltage}V) is below minimum threshold (${load.minVoltage}V). Add more cells in series!`;
  } else if (terminalVoltage > load.maxVoltage) {
    state = 'burnout';
    brightnessPercent = 100;
    messageVi = `Quá tải điện áp (${terminalVoltage}V > ${load.maxVoltage}V)! Tải tiêu thụ có nguy cơ bị cháy hoặc hỏng.`;
    messageEn = `Voltage overload (${terminalVoltage}V > ${load.maxVoltage}V)! The load risks burnout.`;
  } else if (terminalVoltage >= load.minVoltage && terminalVoltage < load.nominalVoltage) {
    state = 'dim';
    brightnessPercent = Math.min(65, Math.max(25, Math.round(((terminalVoltage - load.minVoltage) / (load.nominalVoltage - load.minVoltage)) * 50 + 20)));
    messageVi = `Hoạt động nhẹ (${terminalVoltage}V, ${currentMa}mA). Đèn phát sáng mờ / tải chạy chậm.`;
    messageEn = `Operating weakly (${terminalVoltage}V, ${currentMa}mA). LED glows dimly / load runs slowly.`;
  } else {
    state = 'bright';
    brightnessPercent = Math.min(100, Math.round(75 + ((terminalVoltage - load.nominalVoltage) / (load.maxVoltage - load.nominalVoltage)) * 25));
    messageVi = `Hoạt động tối ưu (${terminalVoltage}V, ${currentMa}mA)! Nguồn điện đủ công suất phát sáng rực rỡ.`;
    messageEn = `Optimal operation (${terminalVoltage}V, ${currentMa}mA)! Sufficient power delivered for bright activation.`;
  }

  return {
    isValid: true,
    singleCellVoc,
    totalVoc,
    terminalVoltage,
    currentMa,
    state,
    messageVi,
    messageEn,
    brightnessPercent,
    anode,
    cathode,
    electrolyte,
    load,
    numCells
  };
}

/**
 * Quiz scoring helper
 */
export function calculateQuizScore(
  answers: Record<number, number>,
  correctAnswers: Record<number, number>
) {
  const questionIds = Object.keys(correctAnswers).map(Number);
  let correctCount = 0;

  for (const qId of questionIds) {
    if (answers[qId] === correctAnswers[qId]) {
      correctCount++;
    }
  }

  const total = questionIds.length;
  const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  return {
    score: correctCount,
    total,
    percentage,
    isPassed: percentage >= 70
  };
}
