import { BatteryComponent, BatteryType, RealWorldApp, QuizQuestion, GlossaryTerm, NavItem } from '../types/index.ts';

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    labelVi: 'Trang chủ',
    labelEn: 'Home',
    iconName: 'Home',
    descriptionVi: 'Khái niệm chuyển đổi hóa năng sang điện năng',
    descriptionEn: 'Core chemical-to-electrical energy conversion'
  },
  {
    id: 'anatomy',
    labelVi: 'Cấu tạo pin',
    labelEn: 'Anatomy',
    iconName: 'Layers',
    descriptionVi: '4 thành phần cốt lõi của pin Zn-Cu cơ bản: Cực âm Zn, Cực dương Cu, Điện ly, Cầu muối',
    descriptionEn: '4 core parts of a basic Zn-Cu cell: Zn Anode, Cu Cathode, Electrolyte, Salt Bridge'
  },
  {
    id: 'how-it-works',
    labelVi: 'Nguyên lý',
    labelEn: 'How It Works',
    iconName: 'Zap',
    descriptionVi: 'Dòng electron bên ngoài và ion bên trong qua các bán phản ứng',
    descriptionEn: 'External electron stream and internal ion migration'
  },
  {
    id: 'types',
    labelVi: 'Các loại pin',
    labelEn: 'Battery Types',
    iconName: 'Cpu',
    descriptionVi: 'So sánh chi tiết pin dùng 1 lần (Primary) và pin sạc (Secondary)',
    descriptionEn: 'In-depth comparison: Primary vs Secondary cells'
  },
  {
    id: 'applications',
    labelVi: 'Ứng dụng',
    labelEn: 'Applications',
    iconName: 'Globe',
    descriptionVi: 'Từ thiết bị di động, xe điện EV đến lưu trữ năng lượng lưới điện',
    descriptionEn: 'From smart devices and EVs to renewable grid storage'
  },
  {
    id: 'lab',
    labelVi: 'Phòng Lab ảo',
    labelEn: 'Virtual Lab',
    iconName: 'FlaskConical',
    descriptionVi: 'Mô phỏng tế bào Daniell Cell động học thời gian thực',
    descriptionEn: 'Real-time interactive Daniell Cell simulator'
  },
  {
    id: 'diy',
    labelVi: 'Tự chế pin',
    labelEn: 'DIY Builder',
    iconName: 'Wrench',
    descriptionVi: 'Chọn điện cực & dung dịch để thắp sáng đèn LED',
    descriptionEn: 'Assemble electrodes & solutions to illuminate circuit loads'
  },
  {
    id: 'quiz',
    labelVi: 'Kiểm tra',
    labelEn: 'Quiz',
    iconName: 'HelpCircle',
    descriptionVi: '8 câu hỏi tương tác kiểm tra kiến thức điện hóa',
    descriptionEn: '8 interactive questions testing electrochemical concepts'
  },
  {
    id: 'glossary',
    labelVi: 'Thuật ngữ',
    labelEn: 'Glossary',
    iconName: 'BookOpen',
    descriptionVi: 'Từ điển song ngữ & tài liệu nghiên cứu chuẩn',
    descriptionEn: 'Bilingual electrochemistry lexicon & references'
  }
];

export const BATTERY_COMPONENTS: BatteryComponent[] = [
  {
    id: 'anode',
    nameVi: 'Cực Âm — Thanh Kẽm (Zn Anode)',
    nameEn: 'Anode — Zinc Electrode (Zn)',
    sign: '-',
    colorCode: '#059669', // Emerald
    shortDescVi: 'Thanh kẽm (Zn) nhúng trong dung dịch ZnSO₄ — nơi xảy ra quá trình oxy hóa (nhường electron).',
    shortDescEn: 'Zinc rod (Zn) immersed in ZnSO₄ — site of oxidation (releases electrons into external circuit).',
    fullDescVi: 'Trong pin Zn-Cu cơ bản (pin Daniell), cực âm là một thanh kim loại Kẽm (Zn). Vì kẽm có tính khử mạnh hơn đồng (thế điện cực chuẩn âm hơn: E° = -0.76 V), các nguyên tử Zn trên bề mặt thanh kẽm dễ dàng bị oxy hóa, nhường 2 electron đi qua dây dẫn mạch ngoài và tách thành ion Zn²⁺ tan vào dung dịch ZnSO₄.',
    fullDescEn: 'In a basic Zn-Cu (Daniell) battery, the anode is a solid Zinc (Zn) metal bar. Because zinc has a stronger reducing tendency than copper (standard potential E° = -0.76 V), surface Zn atoms undergo oxidation, releasing 2 electrons into the external wire while dissolving into the ZnSO₄ solution as Zn²⁺ ions.',
    keyMaterialsVi: [
      'Thanh Kẽm tinh khiết (Zn) dạng tấm hoặc thanh trụ',
      'Dung dịch tiếp xúc trực tiếp: Kẽm sunfat (ZnSO₄ 1M, trong suốt)',
      'Kẹp cá sấu / đầu cốt dẫn điện nối trực tiếp ra dây mạch ngoài',
      'Bề mặt kẽm nhẵn sạch để tối ưu diện tích tiếp xúc ion'
    ],
    keyMaterialsEn: [
      'Pure metallic Zinc (Zn) plate or cylindrical rod',
      'Contacting anolyte: 1M Zinc Sulfate aqueous solution (ZnSO₄)',
      'Conductive terminal clamp leading to the external load wire',
      'Clean metallic surface maximizing solid-liquid reaction area'
    ],
    reactionExample: 'Zn(s) → Zn²⁺(aq) + 2e⁻  (E° = -0.76 V)',
    commonIssuesVi: 'Thanh kẽm bị ăn mòn và mỏng dần theo thời gian phát điện; có thể sủi bọt khí H₂ nếu kẽm lẫn tạp chất hoặc dung dịch quá axit.',
    commonIssuesEn: 'The zinc rod gradually dissolves and thins during discharge; parasitic H₂ gas bubbles can form if the zinc is impure or the solution is acidic.'
  },
  {
    id: 'cathode',
    nameVi: 'Cực Dương — Thanh Đồng (Cu Cathode)',
    nameEn: 'Cathode — Copper Electrode (Cu)',
    sign: '+',
    colorCode: '#0284c7', // Sky / Azure
    shortDescVi: 'Thanh đồng (Cu) nhúng trong dung dịch CuSO₄ — nơi xảy ra quá trình khử (nhận electron).',
    shortDescEn: 'Copper rod (Cu) immersed in CuSO₄ — site of reduction (accepts returning electrons).',
    fullDescVi: 'Cực dương trong pin Zn-Cu cơ bản là thanh kim loại Đồng (Cu) có thế điện cực chuẩn dương hơn (E° = +0.34 V). Electron sau khi chạy qua tải tiêu thụ (bóng đèn, vôn kế) ở mạch ngoài sẽ đi tới thanh Cu. Tại bề mặt cực dương, các ion Cu²⁺ màu xanh lam trong dung dịch nhận 2 electron để bị khử thành kim loại đồng đỏ bám lên thanh Cu.',
    fullDescEn: 'In a basic Zn-Cu cell, the cathode is a Copper (Cu) metal bar operating at a higher potential (E° = +0.34 V). Electrons returning from the external load arrive at the copper rod, where dissolved blue Cu²⁺ ions accept 2 electrons and reduce into solid metallic copper deposited onto the electrode surface.',
    keyMaterialsVi: [
      'Thanh Đồng nguyên chất (Cu) có độ dẫn điện rất cao',
      'Dung dịch tiếp xúc trực tiếp: Đồng(II) sunfat (CuSO₄ 1M, màu xanh lam)',
      'Lớp đồng kim loại mới kết tủa bám dày dần trên thanh Cu',
      'Đầu nối cực dương (+) nối với dây dẫn từ tải tiêu thụ'
    ],
    keyMaterialsEn: [
      'High-conductivity pure Copper (Cu) plate or rod',
      'Contacting catholyte: 1M Copper(II) Sulfate solution (blue CuSO₄)',
      'Freshly plated metallic copper layer accumulating on the cathode',
      'Positive (+) terminal post connected to the external circuit'
    ],
    reactionExample: 'Cu²⁺(aq) + 2e⁻ → Cu(s)  (E° = +0.34 V)',
    commonIssuesVi: 'Nồng độ ion Cu²⁺ giảm dần khi xả pin khiến dung dịch xanh lam nhạt màu và làm giảm nhẹ điện áp của pin.',
    commonIssuesEn: 'As Cu²⁺ ions are consumed during discharge, the blue solution fades and the cell voltage gradually declines.'
  },
  {
    id: 'electrolyte',
    nameVi: 'Dung Dịch Điện Ly (ZnSO₄ & CuSO₄)',
    nameEn: 'Electrolyte Solutions (ZnSO₄ & CuSO₄)',
    sign: 'neutral',
    colorCode: '#d97706', // Amber
    shortDescVi: 'Hai dung dịch muối ZnSO₄ và CuSO₄ dẫn ion bên trong mỗi nửa pin và ngăn electron chạy tắt.',
    shortDescEn: 'Aqueous ZnSO₄ and CuSO₄ solutions conducting ions in each half-cell while blocking internal electrons.',
    fullDescVi: 'Pin Zn-Cu cơ bản sử dụng hai bình dung dịch điện ly riêng biệt: dung dịch Kẽm sunfat (ZnSO₄) ở cực âm và Đồng(II) sunfat (CuSO₄) màu xanh lam ở cực dương. Nước giúp muối phân ly hoàn toàn thành các ion tự do (Zn²⁺, Cu²⁺, SO₄²⁻) để dẫn dòng điện ion bên trong pin, nhưng hoàn toàn không cho electron đi xuyên qua chất lỏng.',
    fullDescEn: 'A basic Zn-Cu battery uses two separate aqueous electrolytes: clear Zinc Sulfate (ZnSO₄) for the anode half-cell and blue Copper(II) Sulfate (CuSO₄) for the cathode half-cell. Dissolved free ions (Zn²⁺, Cu²⁺, SO₄²⁻) carry ionic charge internally while acting as an electronic insulator.',
    keyMaterialsVi: [
      'Dung dịch Kẽm sunfat (ZnSO₄ 1M, không màu) ở cốc Anode',
      'Dung dịch Đồng(II) sunfat (CuSO₄ 1M, màu xanh lam) ở cốc Cathode',
      'Nước cất tinh khiết làm dung môi phân ly các ion muối',
      'Trong thí nghiệm tự chế: có thể thay bằng nước muối NaCl, giấm hoặc nước chanh'
    ],
    keyMaterialsEn: [
      '1M Zinc Sulfate solution (ZnSO₄, clear) in the Anode beaker',
      '1M Copper(II) Sulfate solution (CuSO₄, blue) in the Cathode beaker',
      'Deionized water solvent for complete ionic dissociation',
      'Classroom DIY alternative: NaCl saltwater, vinegar, or lemon juice'
    ],
    reactionExample: 'ZnSO₄ → Zn²⁺ + SO₄²⁻  |  CuSO₄ → Cu²⁺ + SO₄²⁻',
    commonIssuesVi: 'Nước bay hơi làm biến đổi nồng độ dung dịch; nếu để CuSO₄ tràn trực tiếp sang cốc Zn sẽ xảy ra phản ứng hóa học trực tiếp gây hao pin (tự xả).',
    commonIssuesEn: 'Water evaporation alters concentration; if CuSO₄ directly mixes with the Zn rod, copper plates directly onto zinc and wastes energy as heat.'
  },
  {
    id: 'separator',
    nameVi: 'Cầu Muối / Màng Ngăn Xốp',
    nameEn: 'Salt Bridge / Porous Separator',
    sign: 'barrier',
    colorCode: '#6366f1', // Indigo
    shortDescVi: 'Cầu muối (KNO₃ / KCl) ngăn hai dung dịch trộn lẫn nhưng vẫn cho ion di chuyển để cân bằng điện tích.',
    shortDescEn: 'Salt bridge (KNO₃ / KCl) separates both solutions while permitting ion migration for charge neutrality.',
    fullDescVi: 'Cầu muối (thường là ống chữ U chứa muối trơ KNO₃ hoặc KCl trong thạch agar) hoặc màng ngăn gốm xốp là bộ phận khép kín mạch bên trong pin Zn-Cu. Nó ngăn không cho ion Cu²⁺ chạm trực tiếp vào thanh Zn, đồng thời đưa anion (NO₃⁻) sang cốc Anode để trung hòa lượng Zn²⁺ dư và cation (K⁺) sang cốc Cathode bù lượng Cu²⁺ đã mất.',
    fullDescEn: 'The salt bridge (a U-tube containing inert KNO₃ or KCl in agar gel) or a porous ceramic barrier completes the internal circuit of a Zn-Cu cell. It prevents Cu²⁺ from directly contacting the Zn bar while feeding anions (NO₃⁻) to the anode beaker and cations (K⁺) to the cathode beaker to maintain charge balance.',
    keyMaterialsVi: [
      'Ống thủy tinh chữ U chứa dung dịch KNO₃ hoặc KCl hòa trong thạch agar',
      'Cốc gốm xốp (Porous pot) ngăn hai dung dịch trong bình Daniell cổ điển',
      'Dải giấy lọc tẩm dung dịch KCl bão hòa dùng cho mô hình thực hành nhanh',
      'Các ion trơ (K⁺, NO₃⁻, Cl⁻) không tham gia phản ứng với Zn và Cu'
    ],
    keyMaterialsEn: [
      'Glass U-tube filled with KNO₃ or KCl immobilized in agar-agar gel',
      'Unglazed porous ceramic pot in classic single-vessel Daniell cells',
      'Filter paper strip soaked in saturated KCl for quick lab demos',
      'Spectator ions (K⁺, NO₃⁻, Cl⁻) that do not react with Zn or Cu'
    ],
    reactionExample: 'NO₃⁻ ➔ Cốc Zn (Anode)  |  K⁺ ➔ Cốc Cu (Cathode)  (E° = 1.10 V)',
    commonIssuesVi: 'Thạch cầu muối bị khô nứt hoặc có bọt khí kẹt bên trong sẽ làm đứt mạch ion, khiến hiệu điện thế pin tụt về 0 V.',
    commonIssuesEn: 'Dried-out agar gel or trapped air bubbles inside the salt bridge interrupt ion flow and cause the cell voltage to drop to 0 V.'
  }
];

export const BATTERY_TYPES: BatteryType[] = [
  {
    id: 'alkaline',
    category: 'primary',
    nameVi: 'Pin Kiềm (Alkaline Zn-MnO2)',
    nameEn: 'Alkaline (Zn-MnO2)',
    nominalVoltage: '1.5 V',
    energyDensity: '110 - 160 Wh/kg',
    cycleLife: '1 lần (Không thể sạc)',
    anodeMaterial: 'Kẽm bột (Zn) phân tán trong gel',
    cathodeMaterial: 'Mangan đioxit nén (MnO2)',
    electrolyte: 'Kali hydroxit kiềm (KOH ~35-40%)',
    prosVi: ['Giá thành rẻ, phổ biến toàn cầu', 'Thời hạn lưu trữ dài (5-10 năm)', 'Dung lượng gấp 3-5 lần pin than kẽm cổ điển'],
    prosEn: ['Inexpensive and ubiquitously available', 'Long shelf life (5-10 years)', '3-5x higher energy capacity than old zinc-carbon'],
    consVi: ['Không thể sạc lại (nguy cơ phát nổ nếu sạc)', 'Điện áp giảm dần đều khi xả', 'Có nguy cơ rỉ dung dịch kiềm ăn mòn khi hết pin'],
    consEn: ['Single use (hazardous explosion risk if recharged)', 'Sloping discharge voltage curve', 'Prone to potassium hydroxide leakage when depleted'],
    typicalUsesVi: 'Điều khiển TV, đồng hồ treo tường, đồ chơi trẻ em, đèn pin gia đình.',
    typicalUsesEn: 'Remote controls, wall clocks, simple toys, household flashlights.',
    recyclabilityVi: 'Có thể tái chế thu hồi kẽm và thép, tuy nhiên tỷ lệ thu gom thực tế còn thấp.',
    recyclabilityEn: 'Recyclable for zinc and steel recovery; however collection infrastructure varies.'
  },
  {
    id: 'zinc_carbon',
    category: 'primary',
    nameVi: 'Pin Kẽm-Carbon (Leclanché)',
    nameEn: 'Zinc-Carbon (Leclanché Cell)',
    nominalVoltage: '1.5 V',
    energyDensity: '30 - 45 Wh/kg',
    cycleLife: '1 lần (Không thể sạc)',
    anodeMaterial: 'Vỏ lon kẽm kim loại (Zn)',
    cathodeMaterial: 'MnO2 trộn bột than carbon quanh lõi graphite',
    electrolyte: 'Amoni clorua (NH4Cl) hoặc Kẽm clorua (ZnCl2)',
    prosVi: ['Giá thành siêu rẻ', 'Thích hợp cho tải công suất cực thấp'],
    prosEn: ['Lowest manufacturing cost', 'Suitable for low-drain intermittent devices'],
    consVi: ['Mật độ năng lượng rất thấp', 'Vỏ kẽm bị ăn mòn thủng gây rò rỉ axit', 'Nội trở cao, sụt áp nhanh khi dùng tải nặng'],
    consEn: ['Very low energy density', 'Zinc can corrode through causing acidic acid leakage', 'High internal resistance, collapses under heavy load'],
    typicalUsesVi: 'Đồng hồ kim, nhiệt kế điện tử đơn giản.',
    typicalUsesEn: 'Analog clocks, basic remote sensors.',
    recyclabilityVi: 'Thành phần ít kim loại quý, chủ yếu tái chế thép.',
    recyclabilityEn: 'Low recovery value, treated primarily via municipal metal recycling.'
  },
  {
    id: 'li_ion',
    category: 'secondary',
    nameVi: 'Pin Lithium-ion (Li-ion NMC/LCO)',
    nameEn: 'Lithium-ion (NMC/LFP/LCO)',
    nominalVoltage: '3.6 - 3.7 V',
    energyDensity: '180 - 280 Wh/kg',
    cycleLife: '500 - 2,000 chu kỳ',
    anodeMaterial: 'Graphite / Silicon-carbon đan xen Li',
    cathodeMaterial: 'LiCoO2, LiNiMnCoO2 (NMC), hoặc LiFePO4 (LFP)',
    electrolyte: 'LiPF6 trong dung môi hữu cơ carbonate',
    prosVi: ['Mật độ năng lượng cao nhất hiện nay', 'Hiệu điện thế danh định cao (3.7V gấp 2.5 lần pin kiềm)', 'Không bị hiệu ứng nhớ (memory effect)', 'Tốc độ tự xả cực thấp (<2%/tháng)'],
    prosEn: ['Highest commercial energy density', 'High cell voltage (3.7V replaces ~3 alkaline cells)', 'Zero memory effect', 'Extremely low self-discharge (<2%/month)'],
    consVi: ['Cần mạch quản lý pin (BMS) bắt buộc để bảo vệ', 'Nhạy cảm với nhiệt độ cao và nguy cơ thoát nhiệt (thermal runaway)', 'Giá thành cao hơn các dòng pin cũ'],
    consEn: ['Strict BMS (Battery Management System) circuitry required', 'Thermal runaway risk under internal puncture or overcharge', 'Higher production cost'],
    typicalUsesVi: 'Điện thoại thông minh, laptop, máy bay không người lái (Drone), xe máy điện, ô tô điện Tesla/VinFast.',
    typicalUsesEn: 'Smartphones, laptops, consumer drones, electric motorbikes, modern EVs.',
    recyclabilityVi: 'Có giá trị tái chế rất cao để thu hồi Lithium, Niken, Coban bằng công nghệ thủy luyện.',
    recyclabilityEn: 'High economic recycling value to recover Lithium, Nickel, and Cobalt hydrometallurgically.'
  },
  {
    id: 'lead_acid',
    category: 'secondary',
    nameVi: 'Ắc quy Axit-Chì (Lead-Acid)',
    nameEn: 'Lead-Acid Battery (AGM / Flooded)',
    nominalVoltage: '2.0 V / cell (12V pack)',
    energyDensity: '30 - 50 Wh/kg',
    cycleLife: '300 - 600 chu kỳ',
    anodeMaterial: 'Chì xốp kim loại (Pb)',
    cathodeMaterial: 'Chì đioxit (PbO2)',
    electrolyte: 'Dung dịch Axit sunfuric (H2SO4 ~35%)',
    prosVi: ['Có khả năng cung cấp dòng khởi động cực lớn (vài trăm Ampe)', 'Độ tin cậy cao, chịu va đập tốt', 'Chi phí sản xuất trên mỗi kWh thấp'],
    prosEn: ['Surge cold-cranking current (hundreds of amps)', 'Proven robust technology', 'Very low cost per unit energy capacity'],
    consVi: ['Trọng lượng rất nặng (mật độ năng lượng thấp)', 'Chứa chì độc hại và axit sunfuric nguy hiểm', 'Hỏng nhanh nếu để xả kiệt trong thời gian dài (sunfat hóa)'],
    consEn: ['Excessive weight (poor specific energy)', 'Toxic lead and hazardous sulfuric acid contents', 'Suffers rapid sulfation degradation if stored discharged'],
    typicalUsesVi: 'Ắc quy đề nổ động cơ ô tô/xe máy, hệ thống lưu điện dự phòng UPS, xe nâng hàng công nghiệp.',
    typicalUsesEn: 'Automotive engine starting (SLI), data-center UPS backup, warehouse forklifts.',
    recyclabilityVi: 'Tỷ lệ tái chế cao nhất thế giới (>99% vòng lặp khép kín tại các nhà máy chuyên dụng).',
    recyclabilityEn: 'Highest recycling rate of any consumer product (>99% closed loop industrial recovery).'
  },
  {
    id: 'nimh',
    category: 'secondary',
    nameVi: 'Pin Nickel-Kim loại Hydride (NiMH)',
    nameEn: 'Nickel-Metal Hydride (NiMH)',
    nominalVoltage: '1.2 V',
    energyDensity: '60 - 90 Wh/kg',
    cycleLife: '500 - 1,500 chu kỳ',
    anodeMaterial: 'Hợp kim hấp thụ hydro (AB5 / AB2)',
    cathodeMaterial: 'Nickel oxyhydroxide (NiOOH)',
    electrolyte: 'Dung dịch kiềm Kali hydroxit (KOH)',
    prosVi: ['Thay thế hoàn hảo pin AA/AAA 1.5V kiềm thông thường', 'Thân thiện với môi trường hơn pin NiCd (không chứa Cadmium độc hại)', 'An toàn, không lo cháy nổ'],
    prosEn: ['Direct drop-in replacement for standard 1.5V AA/AAA cells', 'Environmentally benign compared to toxic NiCd', 'High intrinsic thermal safety'],
    consVi: ['Điện áp chỉ 1.2V (thấp hơn pin kiềm 1.5V)', 'Tốc độ tự phóng điện cao hơn Li-ion', 'Mật độ năng lượng trung bình'],
    consEn: ['Nominal cell voltage is 1.2V (lower than 1.5V alkaline)', 'Higher self-discharge rate', 'Moderate energy density'],
    typicalUsesVi: 'Đèn flash máy ảnh, tay cầm chơi game không dây, xe hybrid Toyota Prius thế hệ đầu.',
    typicalUsesEn: 'Camera flash units, gaming controllers, cordless phones, early hybrid vehicles (Toyota Prius).',
    recyclabilityVi: 'Dễ thu hồi niken và đất hiếm (Rare earth metals).',
    recyclabilityEn: 'Recoverable for nickel and rare-earth metal constituents.'
  },
  {
    id: 'solid_state',
    category: 'secondary',
    nameVi: 'Pin Thể Rắn (All-Solid-State)',
    nameEn: 'Solid-State Battery (Next-Gen)',
    nominalVoltage: '3.8 - 4.5 V',
    energyDensity: '350 - 500 Wh/kg',
    cycleLife: '1,000 - 3,000+ chu kỳ',
    anodeMaterial: 'Lithium kim loại nguyên chất (Li metal)',
    cathodeMaterial: 'Oxit hàm lượng niken cao hoặc lưu huỳnh (Li-S)',
    electrolyte: 'Chất điện ly gốm rắn hoặc sulfide rắn',
    prosVi: ['Không bắt lửa, loại bỏ hoàn toàn nguy cơ cháy nổ', 'Mật độ năng lượng vượt trội, x2 quãng đường xe điện', 'Sạc siêu nhanh (10-15 phút)', 'Tuổi thọ vượt trội'],
    prosEn: ['Non-flammable, zero thermal runaway risk', 'Extreme energy density doubling EV driving range', 'Ultra-fast charging (10-15 min)', 'Immense cycle durability'],
    consVi: ['Chi phí sản xuất hiện tại rất cao', 'Trở kháng tiếp xúc tiếp giáp rắn-rắn cần áp suất cơ học', 'Đang trong giai đoạn thương mại hóa quy mô lớn'],
    consEn: ['Current manufacturing scale is cost-prohibitive', 'Solid-solid interfacial resistance requires continuous stack pressure', 'Emerging pilot manufacturing phase'],
    typicalUsesVi: 'Xe điện siêu sang thế hệ mới, hàng không vũ trụ, thiết bị quân sự và thiết bị đeo y tế.',
    typicalUsesEn: 'Next-generation electric hypercars, aerospace satellites, military and medical implants.',
    recyclabilityVi: 'Tương đương hoặc thuận lợi hơn Li-ion nhờ loại bỏ dung môi hữu cơ độc hại.',
    recyclabilityEn: 'Equal or cleaner recycling path due to absence of volatile organic solvents.'
  }
];

export const REAL_WORLD_APPS: RealWorldApp[] = [
  {
    id: 'ev',
    categoryVi: 'Giao Thông Vận Tải',
    categoryEn: 'Transportation',
    titleVi: 'Xe Điện Thông Minh (EVs)',
    titleEn: 'Electric Vehicles (EVs)',
    imagePath: '/images/ev_lithium_pack.jpg',
    batteryTechVi: 'Pin Li-ion NMC / LFP (Khối 400V - 800V, dung lượng 60 - 100 kWh)',
    batteryTechEn: 'Li-ion NMC / LFP (400V - 800V pack architecture, 60 - 100 kWh)',
    keyMetricVi: 'Tầm vận hành 400 - 700 km mỗi lần sạc',
    keyMetricEn: '400 - 700 km range per charge',
    descriptionVi: 'Xe điện sử dụng hàng ngàn tế bào pin Lithium ghép nối tiếp và song song trong khung gầm hợp kim nhôm tản nhiệt. Hệ thống điều khiển BMS cân bằng điện áp từng cell và làm mát bằng chất lỏng để tối ưu tuổi thọ.',
    descriptionEn: 'EVs bundle thousands of individual lithium cells in series-parallel configurations within an aluminum skateboard chassis. Liquid thermal cooling loops and BMS microcontrollers balance millivolt differences.',
    challengesVi: 'Thời gian sạc nhanh dưới 15 phút mà không làm hỏng tuổi thọ cell; quản lý nhiệt độ mùa đông.',
    challengesEn: 'Enabling 15-minute ultra-fast charging without lithium plating; cold-weather performance drops.'
  },
  {
    id: 'grid_storage',
    categoryVi: 'Năng Lượng Tái Tạo',
    categoryEn: 'Renewable Grid',
    titleVi: 'Lưu Trữ Năng Lượng Lưới Điện (BESS)',
    titleEn: 'Grid-Scale Energy Storage (BESS)',
    imagePath: '/images/battery_grid_storage.jpg',
    batteryTechVi: 'Lithium Sắt Photphat (LFP) & Pin Dòng Chảy Oxy Hóa-Khử (Redox Flow)',
    batteryTechEn: 'Lithium Iron Phosphate (LFP) & Vanadium Redox Flow Batteries',
    keyMetricVi: 'Quy mô hàng trăm Megawatt-giờ (MWh)',
    keyMetricEn: 'Multi-hundred Megawatt-hour (MWh) capacity',
    descriptionVi: 'Lưu trữ điện gió và mặt trời ban ngày để phát vào giờ cao điểm buổi tối. Pin LFP được ưa chuộng nhờ tính an toàn hóa học, không bắt lửa và chu kỳ hoạt động lên tới 6,000 - 10,000 lần sạc-xả.',
    descriptionEn: 'Stores intermittent wind and solar generation during daytime surplus, discharging into the municipal grid during evening peak hours. LFP chemistry dominates due to intrinsic thermal stability and 10,000-cycle life.',
    challengesVi: 'Tối ưu chi phí bình quân trên mỗi chu kỳ lưu trữ (LCOS) và khả năng phóng điện liên tục 4-8 giờ.',
    challengesEn: 'Minimizing levelized cost of storage (LCOS) and providing 4 to 8-hour continuous discharge duration.'
  },
  {
    id: 'medical_implants',
    categoryVi: 'Y Sinh Học Cấy Ghép',
    categoryEn: 'Biomedical Implants',
    titleVi: 'Máy Tạo Nhịp Tim & Thiết Bị Y Tế',
    titleEn: 'Cardiac Pacemakers & Medical Implants',
    imagePath: '/images/implant_pacemaker_battery.jpg',
    batteryTechVi: 'Pin Lithium-Iodine (Li-I2) thể rắn tự hình thành',
    batteryTechEn: 'Lithium-Iodine (Li-I2) solid-state electrolyte system',
    keyMetricVi: 'Tuổi thọ liên tục 10 - 15 năm không cần thay thế',
    keyMetricEn: '10 - 15 years uninterrupted operating life',
    descriptionVi: 'Thiết bị cấy ghép bên trong cơ thể người đòi hỏi độ tin cậy tuyệt đối 100%. Pin Lithium-Iodine tạo ra lớp điện ly LiI thể rắn tự làm lành, không sinh khí, không bao giờ rò rỉ dung dịch.',
    descriptionEn: 'Implantable medical devices demand absolute zero-failure reliability. The Li-I2 chemistry forms an in-situ solid lithium iodide electrolyte barrier that yields zero gaseous byproducts and zero fluid leakage.',
    challengesVi: 'Không thể tháo rời phẫu thuật thường xuyên; suy giảm dòng điện theo cấp số nhân khi pin cạn dần.',
    challengesEn: 'Surgical replacement entails severe patient risk; internal impedance rises smoothly as energy depletes.'
  },
  {
    id: 'consumer_electronics',
    categoryVi: 'Thiết Bị Tiêu Dùng',
    categoryEn: 'Consumer Electronics',
    titleVi: 'Điện Thoại & Thiết Bị Đeo Thông Minh',
    titleEn: 'Smartphones & Wearable Devices',
    imagePath: '/images/hero_electrochemical_lab.jpg',
    batteryTechVi: 'Lithium-ion Polymer (LiPo) mỏng nhẹ, anode pha trộn Silicon',
    batteryTechEn: 'Pouch Lithium Polymer (LiPo) with Silicon-doped anodes',
    keyMetricVi: 'Mật độ thể tích >750 Wh/L, độ dày chỉ 3 - 5 mm',
    keyMetricEn: '>750 Wh/L volumetric density, under 5mm thickness',
    descriptionVi: 'Hàng tỷ điện thoại thông minh và tai nghe không dây vận hành bằng cell LiPo dạng túi ép nhiệt linh hoạt. Công nghệ anode bổ sung hạt nano silicon giúp tăng mật độ năng lượng thêm 15-20% trong cùng kích thước.',
    descriptionEn: 'Billions of pocket devices rely on pouch-cell LiPo batteries shaped for razor-thin enclosures. Modern silicon-graphene composite anodes expand capacity by 20% compared to conventional graphite.',
    challengesVi: 'Hiện tượng phồng cell do phân hủy dung môi ở nhiệt độ cao; tốc độ sạc nhanh 65W - 120W sinh nhiệt.',
    challengesEn: 'Gas-induced pouch swelling at elevated temperature; managing thermal dissipation under 120W fast charging.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    questionVi: 'Trong quá trình xả điện của pin điện hóa, hiện tượng nào xảy ra tại cực âm (Anode)?',
    questionEn: 'During electrochemical battery discharge, what process occurs at the Anode?',
    optionsVi: [
      'Quá trình khử (nhận electron)',
      'Quá trình oxy hóa (nhường electron vào mạch ngoài)',
      'Dung dịch điện ly bị bay hơi',
      'Không có phản ứng hóa học nào xảy ra'
    ],
    optionsEn: [
      'Reduction process (gaining electrons)',
      'Oxidation process (donating electrons to external circuit)',
      'Electrolyte evaporation',
      'No chemical reaction occurs'
    ],
    correctIndex: 1,
    explanationVi: 'Tại Anode (cực âm trong quá trình xả), chất phản ứng bị OXY HÓA và giải phóng electron: M → Mⁿ⁺ + ne⁻. Các electron này sau đó đi qua dây dẫn mạch ngoài để đến cathode.',
    explanationEn: 'At the Anode during discharge, active material undergoes OXIDATION, relinquishing electrons: M → Mⁿ⁺ + ne⁻. These electrons travel through the external circuit to the cathode.',
    difficulty: 'easy'
  },
  {
    id: 2,
    questionVi: 'Trong tế bào pin Daniell (Kẽm - Đồng), thế điện thế chuẩn của pin (E°cell) xấp xỉ bằng bao nhiêu?',
    questionEn: 'In a standard Daniell Cell (Zinc - Copper), what is the standard cell potential (E°cell)?',
    optionsVi: [
      '0.42 V',
      '1.10 V',
      '2.20 V',
      '3.70 V'
    ],
    optionsEn: [
      '0.42 V',
      '1.10 V',
      '2.20 V',
      '3.70 V'
    ],
    correctIndex: 1,
    explanationVi: 'Thế điện cực chuẩn: E°(Cu²⁺/Cu) = +0.34 V và E°(Zn²⁺/Zn) = -0.76 V. Áp dụng công thức: E°cell = E°cathode - E°anode = 0.34 - (-0.76) = +1.10 V.',
    explanationEn: 'Standard potentials: E°(Cu²⁺/Cu) = +0.34 V, E°(Zn²⁺/Zn) = -0.76 V. Formula: E°cell = E°cathode - E°anode = +0.34 - (-0.76) = +1.10 V.',
    difficulty: 'easy'
  },
  {
    id: 3,
    questionVi: 'Vai trò cốt lõi của "Cầu muối" (Salt Bridge) hoặc màng xốp trong pin điện hóa là gì?',
    questionEn: 'What is the fundamental role of the Salt Bridge or porous separator in a voltaic cell?',
    optionsVi: [
      'Cho phép các electron chạy thẳng từ cốc này sang cốc kia',
      'Giữ trung hòa điện tích giữa 2 nửa pin bằng cách cho các ion di chuyển',
      'Làm nóng dung dịch để phản ứng nhanh hơn',
      'Ngăn cản hoàn toàn mọi ion chuyển động'
    ],
    optionsEn: [
      'Allow electrons to flow directly between beakers',
      'Maintain electrical neutrality by allowing ions to migrate',
      'Heat up the solutions for higher reaction speed',
      'Completely block all ionic movement'
    ],
    correctIndex: 1,
    explanationVi: 'Khi xả pin, ion dương Zn²⁺ tích tụ ở cốc anode và ion Cu²⁺ bị mất đi ở cốc cathode. Cầu muối giải phóng anion (NO3⁻) sang anode và cation (K⁺) sang cathode để duy trì trung hòa điện tích, khép kín mạch điện.',
    explanationEn: 'During discharge, Zn²⁺ builds up in the anode beaker while Cu²⁺ depletes in the cathode. The salt bridge supplies anions (NO3⁻) to the anode and cations (K⁺) to the cathode to preserve electro-neutrality and complete the circuit.',
    difficulty: 'medium'
  },
  {
    id: 4,
    questionVi: 'Theo phương trình Nernst, nếu tăng nồng độ ion Cu²⁺ ở cốc cathode, điện thế tế bào Daniell sẽ thay đổi thế nào?',
    questionEn: 'According to the Nernst equation, what happens to the Daniell cell potential if [Cu²⁺] concentration is increased?',
    optionsVi: [
      'Điện thế tăng lên (E > E°)',
      'Điện thế giảm xuống',
      'Điện thế lập tức về 0 V',
      'Điện thế không bị ảnh hưởng bởi nồng độ'
    ],
    optionsEn: [
      'Cell potential increases (E > E°)',
      'Cell potential decreases',
      'Potential immediately drops to 0 V',
      'Potential is independent of concentration'
    ],
    correctIndex: 0,
    explanationVi: 'Theo Nernst: E = E° - (0.0592/2) * log([Zn²⁺]/[Cu²⁺]). Khi tăng mẫu số [Cu²⁺], tỉ số Q giảm, hàm logarit giảm (hoặc âm hơn), dẫn đến điện thế E của pin tăng lên theo nguyên lý chuyển dịch cân bằng Le Chatelier.',
    explanationEn: 'According to Nernst: E = E° - (0.0592/2) * log([Zn²⁺]/[Cu²⁺]). Increasing [Cu²⁺] decreases the reaction quotient Q, resulting in a higher electromotive force (EMF).',
    difficulty: 'hard'
  },
  {
    id: 5,
    questionVi: 'Loại pin nào sau đây thuộc nhóm "Pin thứ cấp" (Secondary Cell - có thể sạc lại nhiều lần)?',
    questionEn: 'Which of the following belongs to "Secondary Cells" (rechargeable batteries)?',
    optionsVi: [
      'Pin than kẽm cổ điển (Zinc-Carbon Leclanché)',
      'Pin kiềm dùng một lần (Alkaline non-rechargeable)',
      'Pin Lithium-ion trong điện thoại thông minh',
      'Pin cúc áo bạc oxit dùng trong đồng hồ đeo tay'
    ],
    optionsEn: [
      'Classic Zinc-Carbon cell',
      'Disposable Alkaline battery',
      'Lithium-ion battery in smartphones',
      'Silver-oxide button cell in wristwatches'
    ],
    correctIndex: 2,
    explanationVi: 'Pin thứ cấp là pin mà phản ứng hóa học có tính thuận nghịch cao, khi đưa dòng điện ngoài vào thì các chất hoạt động ở điện cực được tái tạo lại trạng thái ban đầu. Pin Lithium-ion là ví dụ điển hình.',
    explanationEn: 'Secondary cells undergo reversible electrochemical reactions. When an external reverse current is applied, active electrode materials are restored to their initial states. Li-ion is the definitive example.',
    difficulty: 'easy'
  },
  {
    id: 6,
    questionVi: 'Tại sao màng ngăn (Separator) trong pin Lithium-ion phải có khả năng dẫn ion nhưng cách điện tuyệt đối?',
    questionEn: 'Why must a Li-ion separator conduct ions while acting as an absolute electrical insulator?',
    optionsVi: [
      'Để pin tự xả hết điện nhanh nhất',
      'Để ion Li+ di chuyển tự do giữa các cực mà không gây ngắn mạch điện tử bên trong',
      'Để biến pin thành tụ điện',
      'Để giữ nhiệt độ pin luôn trên 100°C'
    ],
    optionsEn: [
      'To accelerate self-discharge',
      'To allow Li+ ions to migrate freely without internal electronic short-circuiting',
      'To convert the battery into a capacitor',
      'To keep battery temperature above 100°C'
    ],
    correctIndex: 1,
    explanationVi: 'Nếu màng ngăn dẫn điện, electron sẽ chạy tắt ngay bên trong tế bào pin thay vì đi qua dây dẫn tải ngoài, gây hiện tượng chập mạch (internal short-circuit), phát nhiệt dữ dội và có thể dẫn đến cháy nổ.',
    explanationEn: 'If the separator conducted electrons, current would take an internal shortcut rather than traversing the external workload, precipitating catastrophic internal short-circuiting and thermal runaway.',
    difficulty: 'medium'
  },
  {
    id: 7,
    questionVi: 'Hiện tượng "Gai nhánh kim loại" (Dendrite) nguy hiểm như thế nào đối với pin sạc?',
    questionEn: 'Why are metallic dendrites hazardous in rechargeable battery cells?',
    optionsVi: [
      'Chúng làm pin nặng hơn gấp 10 lần',
      'Chúng phát triển thành tinh thể hình kim đâm xuyên qua màng ngăn gây chập mạch cháy nổ',
      'Chúng đổi màu dung dịch điện ly thành màu tím',
      'Chúng làm tăng điện áp danh định lên 500V'
    ],
    optionsEn: [
      'They make the battery 10x heavier',
      'They grow into needle-like crystals that puncture the separator, causing short circuits and fires',
      'They turn the electrolyte purple',
      'They boost nominal voltage to 500V'
    ],
    correctIndex: 1,
    explanationVi: 'Khi sạc pin ở tốc độ quá cao hoặc nhiệt độ lạnh, các ion kim loại (như Lithium hay Kẽm) lắng đọng không đồng đều tạo thành các tinh thể gai nhọn (dendrite). Khi gai đâm thủng màng ngăn tiếp xúc với cực đối diện, hiện tượng đoản mạch nghiêm trọng sẽ xảy ra.',
    explanationEn: 'During rapid charging or low temperatures, electrodeposited metals can form needle-like branching filaments (dendrites). Once a dendrite pierces the porous separator, it establishes a direct short circuit.',
    difficulty: 'hard'
  },
  {
    id: 8,
    questionVi: 'Theo định luật điện phân Faraday, khối lượng kim loại kẽm bị tan rã ở cực âm phụ thuộc trực tiếp vào yếu tố nào?',
    questionEn: 'According to Faraday’s Laws of Electrolysis, the mass of zinc dissolved at the anode is directly proportional to what?',
    optionsVi: [
      'Màu sắc của cốc thí nghiệm',
      'Tổng điện lượng truyền qua mạch (Q = I * t)',
      'Áp suất không khí trong phòng',
      'Kích thước của vôn kế'
    ],
    optionsEn: [
      'The color of the laboratory beaker',
      'Total electric charge passed through the circuit (Q = I * t)',
      'Atmospheric room pressure',
      'Physical size of the voltmeter'
    ],
    correctIndex: 1,
    explanationVi: 'Định luật Faraday: m = (Q * M) / (n * F) = (I * t * M) / (n * F). Khối lượng chất biến đổi tỷ lệ thuận với cường độ dòng điện (I) và thời gian phản ứng (t).',
    explanationEn: 'Faraday’s First Law: m = (Q * M) / (n * F) = (I * t * M) / (n * F). The mass of electro-dissolved substance is directly proportional to current (I) and elapsed time (t).',
    difficulty: 'medium'
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'anode',
    termVi: 'Cực Âm (Anode)',
    termEn: 'Anode',
    category: 'core',
    definitionVi: 'Điện cực nơi diễn ra quá trình oxy hóa (mất electron). Trong pin xả điện, cực âm mang dấu (-) và giải phóng electron vào mạch tải bên ngoài.',
    definitionEn: 'The electrode where oxidation occurs. During battery discharge, it is the negative terminal, releasing electrons into the external circuit.',
    formulaOrUnit: 'Phản ứng xả: M → Mⁿ⁺ + ne⁻'
  },
  {
    id: 'cathode',
    termVi: 'Cực Dương (Cathode)',
    termEn: 'Cathode',
    category: 'core',
    definitionVi: 'Điện cực nơi diễn ra quá trình khử (thu nhận electron). Trong pin xả điện, cực dương mang dấu (+) và tiếp nhận electron từ mạch ngoài.',
    definitionEn: 'The electrode where reduction takes place. During discharge, it operates as the positive terminal, accepting electrons from the external load.',
    formulaOrUnit: 'Phản ứng xả: Xⁿ⁺ + ne⁻ → X'
  },
  {
    id: 'electrolyte',
    termVi: 'Chất Điện Ly (Electrolyte)',
    termEn: 'Electrolyte',
    category: 'core',
    definitionVi: 'Hợp chất hòa tan trong nước hoặc dung môi hữu cơ phân ly thành các ion tự do chuyển động, dẫn dòng điện ion bên trong tế bào điện hóa.',
    definitionEn: 'A chemical medium containing mobile free ions that provides ionic conductivity between the anode and cathode while remaining electronically insulating.',
    formulaOrUnit: 'Độ dẫn ion: σ (S/cm)'
  },
  {
    id: 'separator',
    termVi: 'Màng Ngăn (Separator)',
    termEn: 'Separator',
    category: 'core',
    definitionVi: 'Màng vi mô polyme hoặc gốm ngăn cách hai cực âm và cực dương tiếp xúc vật lý với nhau, đồng thời có lỗ rỗng để ion tự do thẩm thấu qua.',
    definitionEn: 'A permeable physical barrier placed between electrodes to prevent internal electronic short-circuits while allowing ionic transport.',
    formulaOrUnit: 'Kích thước lỗ xốp: 20-50 nm'
  },
  {
    id: 'salt_bridge',
    termVi: 'Cầu Muối (Salt Bridge)',
    termEn: 'Salt Bridge',
    category: 'electrochemistry',
    definitionVi: 'Ống thủy tinh chữ U chứa dung dịch muối trơ (như KNO3 hoặc KCl) trong gel thạch agar, nối hai nửa pin để duy trì tính trung hòa điện tích.',
    definitionEn: 'A U-tube containing an inert electrolyte immobilized in agar gel that connects two half-cells to maintain electrical neutrality.',
    formulaOrUnit: 'KNO₃ / KCl'
  },
  {
    id: 'redox',
    termVi: 'Phản Ứng Oxy Hóa - Khử (Redox)',
    termEn: 'Redox Reaction',
    category: 'electrochemistry',
    definitionVi: 'Phản ứng hóa học có sự chuyển giao electron giữa các chất tham gia. Quá trình oxy hóa (mất e-) luôn đi kèm với quá trình khử (nhận e-).',
    definitionEn: 'Chemical reactions involving the transfer of electrons between species. Oxidation (electron loss) is intrinsically coupled with reduction (electron gain).',
    formulaOrUnit: 'Khử cho - O nhận (OIL RIG)'
  },
  {
    id: 'nernst',
    termVi: 'Phương Trình Nernst (Nernst Equation)',
    termEn: 'Nernst Equation',
    category: 'electrochemistry',
    definitionVi: 'Phương trình mô tả sự phụ thuộc của thế điện thế tế bào điện hóa vào nồng độ các chất phản ứng và nhiệt độ tuyệt đối.',
    definitionEn: 'An equation relating the reduction potential of an electrochemical reaction to the standard electrode potential, temperature, and reaction quotient.',
    formulaOrUnit: 'E = E° - (RT/nF)·ln(Q)'
  },
  {
    id: 'faraday',
    termVi: 'Hằng Số Faraday (Faraday Constant)',
    termEn: 'Faraday Constant',
    category: 'metrics',
    definitionVi: 'Độ lớn điện tích của một mol electron, ký hiệu là F. Xấp xỉ bằng 96,485 Coulombs trên mỗi mol electron.',
    definitionEn: 'The magnitude of electric charge per mole of electrons, denoted by F. Approximately equal to 96,485 C/mol.',
    formulaOrUnit: 'F = 96,485.33 C/mol'
  },
  {
    id: 'c_rate',
    termVi: 'Chỉ Số C-Rate (Tốc Độ Nạp/Xả)',
    termEn: 'C-Rate',
    category: 'metrics',
    definitionVi: 'Thước đo tốc độ nạp hoặc xả của pin so với dung lượng danh định của nó. Ví dụ 1C nghĩa là xả kiệt toàn bộ dung lượng pin trong 1 giờ.',
    definitionEn: 'A normalized measure of the rate at which a battery is discharged or charged relative to its nominal capacity. 1C discharges full capacity in 1 hour.',
    formulaOrUnit: 'Dòng điện I (A) = C-Rate × Dung lượng (Ah)'
  },
  {
    id: 'energy_density',
    termVi: 'Mật Độ Năng Lượng (Energy Density)',
    termEn: 'Energy Density / Specific Energy',
    category: 'metrics',
    definitionVi: 'Lượng điện năng mà pin có thể tích trữ trên một đơn vị trọng lượng (Wh/kg) hoặc trên một đơn vị thể tích (Wh/L).',
    definitionEn: 'The amount of electrical energy stored per unit mass (gravimetric specific energy, Wh/kg) or per unit volume (volumetric energy density, Wh/L).',
    formulaOrUnit: 'Wh/kg hoặc Wh/L'
  },
  {
    id: 'sei_layer',
    termVi: 'Lớp Màng SEI (Solid Electrolyte Interphase)',
    termEn: 'SEI Layer',
    category: 'technology',
    definitionVi: 'Lớp thụ động hóa cực mỏng hình thành trên bề mặt anode trong chu kỳ sạc đầu tiên của pin Li-ion, bảo vệ điện cực không bị phân hủy thêm.',
    definitionEn: 'A passivation layer formed on the anode surface during the initial formation cycle of a Li-ion cell, preventing continuous electrolyte degradation.',
    formulaOrUnit: 'Độ dày nano: 10 - 50 nm'
  },
  {
    id: 'dendrite',
    termVi: 'Gai Nhánh Kim Loại (Dendrites)',
    termEn: 'Dendrites',
    category: 'technology',
    definitionVi: 'Các vi tinh thể kim loại hình nhánh cây mọc ra từ điện cực trong quá trình sạc pin, có nguy cơ đâm thủng màng ngăn gây đoản mạch.',
    definitionEn: 'Microscopic crystalline metal filaments that nucleate and grow from electrodes during recharging, posing internal short-circuiting risks.',
    formulaOrUnit: 'Nguyên nhân gây đoản mạch'
  },
  {
    id: 'bms',
    termVi: 'Hệ Thống Quản Lý Pin (BMS)',
    termEn: 'Battery Management System (BMS)',
    category: 'technology',
    definitionVi: 'Mạch vi xử lý điện tử giám sát điện áp từng cell, nhiệt độ, dòng điện, bảo vệ pin khỏi quá nạp, quá xả và cân bằng dung lượng.',
    definitionEn: 'An electronic control architecture monitoring individual cell voltages, temperature, and current, protecting against overvoltage, overcurrent, and thermal limits.',
    formulaOrUnit: 'Bảo vệ OVP / UVP / OTP'
  }
];
