// ============================================================
// DENTAL HEALTH DATA SET (VANILLA JS PORT)
// ============================================================
const TREATMENTS = [
  {
    id: 'dental-implants',
    name: 'Single/Full Mouth Dental Implants',
    category: 'restorative',
    description: 'Permanent, natural-looking tooth replacement with lifetime durability.',
    basePrice: 0,
    duration: 'Surgical series',
    benefits: [
      'Lifetime permanent durability',
      'Minimally invasive, immediate-load implants',
      'Feels, bites, and brushes like natural teeth',
      'Prevents jawbone regression'
    ],
    iconName: 'ShieldCheck'
  },
  {
    id: 'teeth-whitening',
    name: 'Laser Teeth Whitening',
    category: 'cosmetic',
    description: 'Get up to 4 shades lighter smile in just 45 minutes.',
    basePrice: 0,
    duration: '45 mins',
    benefits: [
      'Immediate, stunning results before weddings or events',
      '100% enamel-safe specialized procedure',
      'Removes deep tea, coffee, and tobacco stains',
      'Advanced sensitivity-shield technology'
    ],
    iconName: 'Sparkles'
  },
  {
    id: 'veneers',
    name: 'Porcelain Veneers & Laminates',
    category: 'cosmetic',
    description: 'Fix gaps, chips, and discoloration seamlessly.',
    basePrice: 0,
    duration: '2 sittings',
    benefits: [
      'Hollywood glass-smile aesthetics',
      'Ultra-thin, custom-crafted porcelain sheets',
      'Highly stain-resistant materials',
      'Closes stubborn teeth gaps permanently'
    ],
    iconName: 'Crown'
  },
  {
    id: 'aligners',
    name: 'Invisible Aligners (Clear Aligners)',
    category: 'cosmetic',
    description: 'Modern, wireless alternative to metallic braces.',
    basePrice: 0,
    duration: '6 to 14 months',
    benefits: [
      'Completely invisible, wireless aligners',
      'Easily removable for eating & brushing',
      'Fewer clinical visits required',
      'Detailed 3D smile-map simulation check'
    ],
    iconName: 'Layers'
  },
  {
    id: 'rct',
    name: 'Single-Sitting Root Canal Treatment (RCT)',
    category: 'general',
    description: 'Pain-free infection removal using digital rotary technology.',
    basePrice: 0,
    duration: 'Single sitting',
    benefits: [
      'Saves natural tooth from absolute extraction',
      'Quick single-sitting procedure',
      'Advanced local anesthesia & rotary files',
      'Instantly relieves severe throbbing pain'
    ],
    iconName: 'Activity'
  },
  {
    id: 'extraction',
    name: 'Advanced Wisdom Tooth Extraction',
    category: 'general',
    description: 'Micro-surgical precision with minimal recovery time.',
    basePrice: 0,
    duration: '30 mins',
    benefits: [
      'Micro-surgical precise removal',
      'Minimizes post-extraction swelling',
      'Ultrasonic bone cutting for minimal discomfort',
      'Prevents damage to adjacent teeth'
    ],
    iconName: 'UserX'
  },
  {
    id: 'kids-pedodontics',
    name: 'Kids Dental Care (Pedodontics)',
    category: 'general',
    description: 'Gentle, friendly, and fear-free environment for children.',
    basePrice: 0,
    duration: '30 mins',
    benefits: [
      'Sparkle Junior specialized fear-free setups',
      'Preventive fluoride applications',
      'Habit breaking therapies & early braces',
      'Friendly clinical team kids love visiting'
    ],
    iconName: 'Smile'
  }
];

const DENTISTS = [
  {
    id: 'dr-amit',
    name: 'Dr. Amit Sharma, BDS, MDS',
    role: 'Head Doctor & Clinical Director',
    specialty: 'Oral & Maxillofacial Implantologist',
    bio: 'With over 12+ years of clinical excellence, Dr. Sharma specializes in advanced laser dentistry and immediate-load dental implants. Trained internationally, he has successfully delivered over 5,000+ happy smiles.',
    education: 'MDS - Oral & Maxillofacial Implantology',
    rating: 5.0,
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    imageSrc: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600'
  }
];

const REVIEWS = [
  {
    id: 'rev-1',
    patientName: 'Anjali Verma',
    treatment: 'Single-Sitting RCT',
    rating: 5,
    comment: 'Mujhe Root Canal se bohot darr lagta tha, par Dr. Amit ne ekdam painlessly single sitting mein khatam kar diya. Truly the best dental clinic in Bhopal!',
    date: 'May 14, 2026',
    smileImproved: true
  },
  {
    id: 'rev-2',
    patientName: 'Rahul Malhotra',
    treatment: 'Laser Teeth Whitening',
    rating: 5,
    comment: 'Got my teeth whitening done before my wedding. The results are amazing and the staff is extremely professional.',
    date: 'Apr 28, 2026',
    smileImproved: true
  }
];

const SYMPTOMS_GUIDE = [
  {
    id: 'symp-persistent-ache',
    symptom: 'Sharp, throbbing, or continuous tooth pain',
    severity: 'high',
    homeCare: 'Apply cold compress externally, rinse with warm saltwater. Avoid biting down on the tooth.',
    clinicalAction: 'Requires immediate Single-Sitting Root Canal evaluation to stop nerve infection.'
  },
  {
    id: 'symp-cold-hot-sensitivity',
    symptom: 'Sudden pain with hot or freezing hot foods',
    severity: 'low',
    homeCare: 'Use desensitizing paste; avoid acidic drinks.',
    clinicalAction: 'Schedule routine checkup; could indicate minor decay or wear.'
  },
  {
    id: 'symp-bleeding-floss',
    symptom: 'Bleeding gums when brushing or flossing',
    severity: 'medium',
    homeCare: 'Brush with ultra-soft head; maintain oral hygiene.',
    clinicalAction: 'Early-stage plaque indicates professional scaling is highly recommended.'
  },
  {
    id: 'symp-chipped-enamel',
    symptom: 'Chipped, jagged, or cracked physical tooth edge',
    severity: 'medium',
    homeCare: 'Avoid biting hard items. Keep section clean.',
    clinicalAction: 'Book within 48 hours for cosmetic porcelain bonding or laminate to arrest decay.'
  },
  {
    id: 'symp-swollen-jaw',
    symptom: 'Swollen cheeks, swollen jaw, or fever',
    severity: 'high',
    homeCare: 'Take pain relievers temporary. Keep head elevated.',
    clinicalAction: 'Contact our 24/7 emergency support line. Indicates acute dental abscess.'
  }
];

const FAQS = [
  {
    id: 'faq-1',
    question: 'Kya Root Canal treatment mein bohot dard hota hai?',
    answer: 'Bilkul nahi! Hamare clinic mein advanced local anesthesia aur rotary files use hoti hain, jisse treatment ekdam pain-free hota hai.',
    category: 'Root Canal'
  },
  {
    id: 'faq-2',
    question: 'Invisible Aligners/Braces ka duration kitna hota hai?',
    answer: 'Case ki complexity ke hisab se duration 6 se 14 mahine tak ho sakta hai. Precise evaluation ke liye aap free scan schedule kar sakte hain.',
    category: 'Aligners'
  },
  {
    id: 'faq-3',
    question: 'Kya aapke paas dental insurance support available hai?',
    answer: 'Haan, hum kai major health insurance partners aur flexible EMI options (0% Interest) ke sath treatments provide karte hain.',
    category: 'Insurance'
  }
];

// ============================================================
// SAFE STORAGE WRAPPER FOR LOCAL DESKTOP EXECUTIONS
// ============================================================
const safeStorage = {
  _memoryStore: {},
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return this._memoryStore[key] || null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      this._memoryStore[key] = String(value);
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      delete this._memoryStore[key];
    }
  }
};

// ============================================================
// APPLICATION STATE DECLARES
// ============================================================
let activeSymptomsList = [];
let selectedTreatmentCategory = 'all';
let selectedTreatmentId = 'rct';
let selectedInsuranceProvider = 'Delta Dental';
let copayPercent = 50;

// Testimonial slider state
let currentReviewIndex = 0;

// Ensure Lucide can process the HTML elements
function refreshIcons() {
  if (typeof window.lucide !== 'undefined') {
    window.lucide.createIcons();
  }
}

// Helper to format currency
function formatUSD(val) {
  return "Free Quote";
}

// ============================================================
// MOBILE NAVIGATION HAMBURGER DRAWER CALLBACK
// ============================================================
function setupNavigation() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('hidden');
    });
  }

  // Close drawer on navigating anywhere from mobile links
  const mobileLinks = document.querySelectorAll('.mobile-nav-target');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileDrawer) mobileDrawer.classList.add('hidden');
    });
  });

  // Smooth scroll tracking classes for desktop
  const activeClass = ['text-teal-700', 'bg-teal-50', 'font-semibold'];
  const inactiveClass = ['text-gray-600', 'hover:text-teal-650', 'hover:bg-gray-50'];
  const navTargets = document.querySelectorAll('.nav-target');

  navTargets.forEach(target => {
    target.addEventListener('click', () => {
      navTargets.forEach(t => {
        t.classList.remove(...activeClass);
        t.classList.add(...inactiveClass);
      });
      target.classList.add(...activeClass);
      target.classList.remove(...inactiveClass);
    });
  });
}

// ============================================================
// SYMPTOM TRIAGE (SELF-ASSESSMENT) LOGIC
// ============================================================
function renderTriageChecker() {
  const resetBtn = document.getElementById('symptoms-reset-btn');
  const resultsWrapper = document.getElementById('self-assessment-results');
  const emptyState = document.getElementById('self-assessment-empty');
  const insightsContainer = document.getElementById('matched-symptom-insights');
  const statusBadgeContainer = document.getElementById('triage-status-badge');
  const actionsBlock = document.getElementById('triage-actions-block');
  const severeWarning = document.getElementById('triage-severe-warning');
  const btnCall = document.getElementById('triage-btn-call');

  // Clear or render state
  if (activeSymptomsList.length === 0) {
    emptyState?.classList.remove('hidden');
    resultsWrapper?.classList.add('hidden');
    actionsBlock?.classList.add('hidden');
    return;
  }

  emptyState?.classList.add('hidden');
  resultsWrapper?.classList.remove('hidden');
  actionsBlock?.classList.remove('hidden');

  if (insightsContainer) {
    insightsContainer.innerHTML = '';
  }

  // Track if we have any high severity symptom
  let highestSeverity = 'low';

  // Find matches in guide
  for (const symptomId of activeSymptomsList) {
    const rawBtn = document.querySelector(`[data-symptom-id="${symptomId}"]`);
    if (!rawBtn) continue;

    // Get text label
    const label = rawBtn.querySelector('.font-semibold')?.textContent || '';
    
    // Map to guide
    const match = SYMPTOMS_GUIDE.find(sg => sg.symptom.toLowerCase().includes(label.substring(0, 15).toLowerCase()));
    if (!match) continue;

    if (match.severity === 'high') {
      highestSeverity = 'high';
    } else if (match.severity === 'medium' && highestSeverity !== 'high') {
      highestSeverity = 'medium';
    }

    // Build segment card
    const card = document.createElement('div');
    card.className = 'pt-3.5 first:pt-0 pb-3 block text-left space-y-1.5';
    card.innerHTML = `
      <div class="flex items-center gap-1.5">
        <span class="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
        <h6 class="font-bold text-xs uppercase tracking-wide text-gray-900">${match.symptom}</h6>
      </div>
      <div class="space-y-1 text-xs text-gray-650 pl-3">
        <p class="leading-relaxed"><strong class="text-teal-950 font-semibold font-mono text-[10px] uppercase">Homecare Relief:</strong> ${match.homeCare}</p>
        <p class="leading-relaxed"><strong class="text-teal-950 font-semibold font-mono text-[10px] uppercase">Clinical Action:</strong> ${match.clinicalAction}</p>
      </div>
    `;
    insightsContainer?.appendChild(card);
  }

  // Render priority status indicators
  if (statusBadgeContainer) {
    if (highestSeverity === 'high') {
      statusBadgeContainer.innerHTML = `
        <span class="px-2.5 py-1 bg-red-105 bg-red-100 text-red-750 text-red-700 text-[10px] font-mono font-bold rounded border border-red-250 flex items-center gap-1">
          <span class="w-2 h-2 rounded-full bg-red-650 animate-ping"></span>
          PRIORITY: EMERGENCY RECONSTRUCT
        </span>
      `;
      severeWarning?.classList.remove('hidden');
      btnCall?.classList.remove('hidden');
      btnCall?.classList.add('flex');
    } else if (highestSeverity === 'medium') {
      statusBadgeContainer.innerHTML = `
        <span class="px-2.5 py-1 bg-amber-100 text-amber-800 text-[10px] font-mono font-bold rounded border border-amber-250 flex items-center gap-1">
          PRIORITY: SCHEDULE SOON (14 DAYS)
        </span>
      `;
      severeWarning?.classList.add('hidden');
      btnCall?.classList.remove('flex');
      btnCall?.classList.add('hidden');
    } else {
      statusBadgeContainer.innerHTML = `
        <span class="px-2.5 py-1 bg-emerald-110 bg-emerald-100 text-emerald-800 text-[10px] font-mono font-bold rounded border border-emerald-250 flex items-center gap-1">
          PRIORITY: ROUTINE ADVISORY
        </span>
      `;
      severeWarning?.classList.add('hidden');
      btnCall?.classList.remove('flex');
      btnCall?.classList.add('hidden');
    }
  }

  // Hook-up reset helper
  if (resetBtn) {
    resetBtn.onclick = () => {
      activeSymptomsList = [];
      document.querySelectorAll('.symptom-btn').forEach(btn => {
        btn.classList.remove('border-teal-500', 'bg-teal-50/70');
        const check = btn.querySelector('.checkbox-indicator');
        if (check) {
          check.innerHTML = '';
          check.classList.remove('bg-teal-600', 'border-teal-600');
          check.classList.add('bg-white', 'border-gray-300');
        }
      });
      renderTriageChecker();
    };
  }

  refreshIcons();
}

function setupTriageSystem() {
  const symptomButtons = document.querySelectorAll('.symptom-btn');
  
  symptomButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-symptom-id') || '';
      const check = btn.querySelector('.checkbox-indicator');
      const alreadySelected = activeSymptomsList.includes(id);

      // Deselect all symptoms first
      activeSymptomsList = [];
      symptomButtons.forEach(b => {
        b.classList.remove('border-teal-500', 'bg-teal-50/70');
        const c = b.querySelector('.checkbox-indicator');
        if (c) {
          c.innerHTML = '';
          c.classList.remove('bg-teal-600', 'border-teal-600');
          c.classList.add('bg-white', 'border-gray-300');
        }
      });
      
      if (!alreadySelected) {
        // Choose only the clicked symptom
        activeSymptomsList = [id];
        btn.classList.add('border-teal-500', 'bg-teal-50/70');
        if (check) {
          check.innerHTML = '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" style="width: 14px; height: 14px; display: block;"><path d="M4 12L9 17L20 6"></path></svg>';
          check.classList.remove('bg-white', 'border-gray-300');
          check.classList.add('bg-teal-600', 'border-teal-600');
        }
      }
      
      renderTriageChecker();
    });
  });

  // Triage Autofill action: fill scheduler!
  const autofillBtn = document.getElementById('triage-btn-autofill');
  autofillBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    
    // Choose appropriate default treatment to select
    let targetId = 'rct';
    
    const hasSevere = activeSymptomsList.some(id => id === 'symp-1' || id === 'symp-5');
    const hasBleeding = activeSymptomsList.includes('symp-3');
    const hasChipped = activeSymptomsList.includes('symp-4');

    if (hasSevere) {
      targetId = 'rct';
      selectedTreatmentCategory = 'general';
    } else if (hasBleeding) {
      targetId = 'kids-pedodontics';
      selectedTreatmentCategory = 'general';
    } else if (hasChipped) {
      targetId = 'veneers';
      selectedTreatmentCategory = 'cosmetic';
    }

    selectedTreatmentId = targetId;
    renderTreatmentCalculator();
    
    // Smooth scroll down
    const dst = document.getElementById('estimator-booking-block');
    dst?.scrollIntoView({ behavior: 'smooth' });
  });
}

// ============================================================
// DYNAMIC COST ESTIMATOR & INVOICE FLOW
// ============================================================
function updateEstimatorInvoice() {
  const currentService = TREATMENTS.find(t => t.id === selectedTreatmentId);
  const insuranceSelector = document.getElementById('calc-insurance');
  const copaySliderWrapper = document.getElementById('copay-slider-wrapper');
  const privatePayDisclaimer = document.getElementById('private-pay-disclaimer');
  const rangeInput = document.getElementById('copay-range');
  const sliderPercentageLbl = document.getElementById('slider-percentage');

  const invoiceServiceLbl = document.getElementById('invoice-service');
  const invoiceBaseLbl = document.getElementById('invoice-base');
  const invoiceSubRow = document.getElementById('invoice-substract-row');
  const invoiceSubLbl = document.getElementById('invoice-substract');
  const invoiceSubHeader = document.getElementById('invoice-substract-label');
  const invoiceNetLbl = document.getElementById('invoice-net');

  if (!currentService) return;

  const insuranceValue = insuranceSelector?.value || 'Delta Dental';

  if (insuranceValue === 'No Insurance' || insuranceValue === 'Private Pay (0% Interest EMI Access)') {
    // Hide standard slider, show private-pay flat 0% interest EMI options
    copaySliderWrapper?.classList.add('hidden');
    if (privatePayDisclaimer) {
      privatePayDisclaimer.classList.remove('hidden');
      privatePayDisclaimer.innerHTML = 'Private cash clients receive <strong>0% Interest Flexible EMI Options</strong> and priority scheduling with Dr. Amit Sharma!';
    }

    if (invoiceSubHeader) invoiceSubHeader.innerText = 'Flexible EMI:';
    if (invoiceSubLbl) invoiceSubLbl.innerText = '0% Interest EMI';
    if (invoiceSubRow) invoiceSubRow.classList.remove('hidden');
  } else {
    // Show standard slider, calculate potential dental partner coverage
    copaySliderWrapper?.classList.remove('hidden');
    privatePayDisclaimer?.classList.add('hidden');

    if (rangeInput && sliderPercentageLbl) {
      copayPercent = parseInt(rangeInput.value, 10);
      sliderPercentageLbl.innerText = `${copayPercent}% Coverage`;
    }

    if (invoiceSubHeader) invoiceSubHeader.innerText = 'Partner Network:';
    if (invoiceSubLbl) invoiceSubLbl.innerText = 'Fully Supported';
    if (invoiceSubRow) invoiceSubRow.classList.remove('hidden');
  }

  // Set text representations inside receipt invoice box
  if (invoiceServiceLbl) invoiceServiceLbl.innerText = currentService.name;
  if (invoiceBaseLbl) invoiceBaseLbl.innerText = 'FREE First Consult';
  if (invoiceNetLbl) invoiceNetLbl.innerText = '₹0 (Consult / Call back)';
}

function renderTreatmentCalculator() {
  const container = document.getElementById('treatment-cards-grid');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const detailBox = document.getElementById('treatment-detail-box');
  const detailTitle = document.getElementById('detail-title');
  const detailDesc = document.getElementById('detail-desc');
  const detailBenefits = document.getElementById('detail-benefits');

  if (!container) return;
  container.innerHTML = '';

  // Filter lists
  const filtered = TREATMENTS.filter(t => {
    if (selectedTreatmentCategory === 'all') return true;
    return t.category === selectedTreatmentCategory;
  });

  filtered.forEach(treat => {
    const isSelected = treat.id === selectedTreatmentId;
    const cardBtn = document.createElement('button');
    cardBtn.type = 'button';
    
    // Aesthetic borders
    if (isSelected) {
      cardBtn.className = 'w-full text-left p-4 rounded-2xl border-2 border-teal-500 bg-teal-50/40 ring-1 ring-teal-500 shadow-md transition-all flex items-start gap-3 cursor-pointer';
    } else {
      cardBtn.className = 'w-full text-left p-4 rounded-2xl border-2 border-gray-150 bg-white hover:border-gray-250 hover:shadow-xs transition-all flex items-start gap-3 cursor-pointer';
    }

    cardBtn.innerHTML = `
      <div class="w-8 h-8 rounded-lg ${isSelected ? 'bg-teal-600 text-white' : 'bg-gray-50 text-gray-500'} flex items-center justify-center shrink-0">
        <i data-lucide="${getIconName(treat.category)}" class="w-4.5 h-4.5"></i>
      </div>
      <div>
        <div class="flex justify-between items-baseline gap-2">
          <h4 class="font-bold text-xs sm:text-sm text-gray-900 leading-tight truncate max-w-[150px]">${treat.name}</h4>
          <span class="font-mono text-[10px] font-bold text-teal-850 text-teal-600 shrink-0 uppercase tracking-wide bg-teal-50 px-1.5 py-0.5 rounded border border-teal-100">Free Checkup</span>
        </div>
        <p class="text-[11px] text-gray-550 line-clamp-1 mt-0.5">${treat.description}</p>
        <div class="flex gap-2 items-center mt-1 text-[10px] font-mono text-gray-400">
          <span>📅 Duration: ${treat.duration}</span>
        </div>
      </div>
    `;

    cardBtn.addEventListener('click', () => {
      selectedTreatmentId = treat.id;
      renderTreatmentCalculator();
    });

    container.appendChild(cardBtn);
  });

  // Render Category Tab toggles
  categoryTabs.forEach(tab => {
    const cat = tab.getAttribute('data-category');
    if (cat === selectedTreatmentCategory) {
      tab.className = 'category-tab px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl capitalize transition-all cursor-pointer bg-white text-teal-950 shadow-sm';
    } else {
      tab.className = 'category-tab px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl capitalize transition-all cursor-pointer text-gray-500 hover:text-teal-700 hover:bg-white/35';
    }
  });

  // Render detail callout box state
  const selectedServiceObj = TREATMENTS.find(t => t.id === selectedTreatmentId);
  if (selectedServiceObj && detailBox && detailTitle && detailDesc && detailBenefits) {
    detailBox.classList.remove('hidden');
    detailTitle.innerText = selectedServiceObj.name;
    detailDesc.innerText = selectedServiceObj.description;

    detailBenefits.innerHTML = '';
    selectedServiceObj.benefits.forEach(benefit => {
      const element = document.createElement('div');
      element.className = 'flex items-center gap-1.5 text-xs text-gray-700';
      element.innerHTML = `
        <i data-lucide="check" class="w-3.5 h-3.5 text-emerald-500 stroke-[3] shrink-0"></i>
        <span class="leading-tight">${benefit}</span>
      `;
      detailBenefits.appendChild(element);
    });
  } else {
    detailBox?.classList.add('hidden');
  }

  // Update dynamic co-pay pricing details
  updateEstimatorInvoice();
  refreshIcons();
}

function getIconName(category) {
  switch (category) {
    case 'cosmetic': return 'sparkles';
    case 'restorative': return 'hammer';
    case 'emergency': return 'shield-alert';
    default: return 'stethoscope';
  }
}

function setupCostEstimator() {
  // Category tabs click listener
  const categoryTabs = document.querySelectorAll('.category-tab');
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      selectedTreatmentCategory = tab.getAttribute('data-category') || 'all';
      renderTreatmentCalculator();
    });
  });

  // Slider change listeners
  const rangeInput = document.getElementById('copay-range');
  rangeInput?.addEventListener('input', () => {
    updateEstimatorInvoice();
  });

  // Provider selector listener
  const insuranceSelector = document.getElementById('calc-insurance');
  insuranceSelector?.addEventListener('change', () => {
    updateEstimatorInvoice();
  });
}

// ============================================================
// SCHEDULER DATE & SPECIALIST ALERTS
// ============================================================
function setupScheduleVerifier() {
  const dentistSelect = document.getElementById('book-dentist');
  const dateInput = document.getElementById('book-date');
  const alertWrapper = document.getElementById('booking-schedule-alert');
  const alertText = document.getElementById('schedule-alert-text');

  function checkAvailability() {
    if (!dentistSelect || !dateInput || !alertWrapper || !alertText) return;

    const chosenDentistValue = dentistSelect.value;
    const dateString = dateInput.value;

    if (!dateString) {
      alertWrapper.classList.add('hidden');
      return;
    }

    const dateObj = new Date(dateString + 'T00:00:00');
    const dayIndex = dateObj.getDay(); // 0 is Sunday, 1 is Monday ... etc
    const weekdayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIndex];

    const targetDentist = DENTISTS.find(d => d.id === chosenDentistValue);
    if (!targetDentist) return;

    // Check if weekday is supported
    const isAvailable = targetDentist.availableDays.includes(weekdayName);

    if (!isAvailable) {
      alertWrapper.classList.remove('hidden');
      alertText.innerText = `${targetDentist.name} is not on clinical duty on ${weekdayName}s. Their active rotations are: ${targetDentist.availableDays.join(', ')}. Please choose another clinician or reschedule.`;
    } else {
      alertWrapper.classList.add('hidden');
    }
  }

  dentistSelect?.addEventListener('change', checkAvailability);
  dateInput?.addEventListener('change', checkAvailability);
}

// ============================================================
// APPOINTMENT BOOKING REGISTRATION & PERSISTENCE
// ============================================================
function setupBookingSystem() {
  const form = document.getElementById('booking-form');
  const successBox = document.getElementById('booking-success-wrapper');
  const successMsg = document.getElementById('success-message');
  const successCodeLbl = document.getElementById('success-code');
  const successResetBtn = document.getElementById('success-reset-btn');

  // Load persistence top banner controls
  const toastBlock = document.getElementById('booking-persistence-toast');
  const toastSummary = document.getElementById('toast-booking-summary');
  const toastScrollBtn = document.getElementById('toast-btn-scroll');
  const toastCancelBtn = document.getElementById('toast-btn-cancel');

  // Confirmation modal controls
  const cancelModal = document.getElementById('cancel-modal');
  const modalDismiss = document.getElementById('modal-btn-dismiss');
  const modalConfirm = document.getElementById('modal-btn-confirm');

  function loadSavedBooking() {
    const raw = safeStorage.getItem('sparkle_booking');
    if (!raw) {
      toastBlock?.classList.add('hidden');
      return;
    }

    try {
      const data = JSON.parse(raw);
      
      // Update persistent toast messages
      if (toastSummary) {
        toastSummary.innerHTML = `<strong>Appointment secured!</strong> ${data.patientName} is scheduled with <strong>${data.dentistName}</strong> on ${data.bookingDate} at ${data.bookingTime}.`;
      }
      toastBlock?.classList.remove('hidden');

      // Hide form proper and show Success Block instead so we don't duplicate
      if (form && successBox && successMsg && successCodeLbl) {
        form.classList.add('hidden');
        successBox.classList.remove('hidden');
        successCodeLbl.innerText = data.voucherCode;
        successMsg.innerText = `You have an active appointment booked with ${data.dentistName} for ${data.treatmentName}.`;
      }

    } catch (err) {
      console.error('Persistence error: ', err);
    }
  }

  // Safe voucher generation
  function generateVoucherCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'SPK-';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    code += '-';
    for (let i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  // Handle clinical booking form
  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const selectedServiceObj = TREATMENTS.find(t => t.id === selectedTreatmentId);
    if (!selectedServiceObj) return;

    const dentistSelect = document.getElementById('book-dentist');
    const nameInput = document.getElementById('book-name');
    const phoneInput = document.getElementById('book-phone');
    const emailInput = document.getElementById('book-email');
    const dateInput = document.getElementById('book-date');
    const timeSelect = document.getElementById('book-time');

    if (!dentistSelect || !nameInput || !phoneInput || !emailInput || !dateInput || !timeSelect) return;

    const targetDentist = DENTISTS.find(d => d.id === dentistSelect.value);
    if (!targetDentist) return;

    const voucher = generateVoucherCode();

    const payload = {
      treatmentId: selectedServiceObj.id,
      treatmentName: selectedServiceObj.name,
      dentistId: targetDentist.id,
      dentistName: targetDentist.name,
      patientName: nameInput.value.trim(),
      patientPhone: phoneInput.value.trim(),
      patientEmail: emailInput.value.trim(),
      bookingDate: dateInput.value,
      bookingTime: timeSelect.value,
      voucherCode: voucher
    };

    // Save to LocalStorage
    safeStorage.setItem('sparkle_booking', JSON.stringify(payload));

    // Show voucher ui
    if (successBox && successCodeLbl && successMsg) {
      form.classList.add('hidden');
      successBox.classList.remove('hidden');
      successCodeLbl.innerText = voucher;
      successMsg.innerText = `${payload.patientName}, your clinic reservation sheet has been locked for ${payload.bookingDate} at ${payload.bookingTime}.`;
    }

    // Refresh and reveal toast banner
    loadSavedBooking();
    
    // Smooth scroll back to calculator invoice
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    refreshIcons();
  });

  // Safe voucher reset action
  successResetBtn?.addEventListener('click', () => {
    safeStorage.removeItem('sparkle_booking');
    form?.reset();
    form?.classList.remove('hidden');
    successBox?.classList.add('hidden');
    toastBlock?.classList.add('hidden');
    refreshIcons();
  });

  // Toast Scroll and cancellation modal hooks
  toastScrollBtn?.addEventListener('click', () => {
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  });

  toastCancelBtn?.addEventListener('click', () => {
    cancelModal?.classList.remove('hidden');
  });

  modalDismiss?.addEventListener('click', () => {
    cancelModal?.classList.add('hidden');
  });

  modalConfirm?.addEventListener('click', () => {
    safeStorage.removeItem('sparkle_booking');
    cancelModal?.classList.add('hidden');
    toastBlock?.classList.add('hidden');
    
    // Restore booking form
    form?.reset();
    form?.classList.remove('hidden');
    if (successBox) successBox.classList.add('hidden');

    refreshIcons();
  });

  // Initial load
  loadSavedBooking();
}

// ============================================================
// SMILE WHITENING SIMULATOR SLIDER
// ============================================================
function setupWhiteningSimulator() {
  const scrollRange = document.getElementById('whitening-scroller');
  const overlayTeeth = document.getElementById('before-teeth-overlay');
  const dividerLine = document.getElementById('before-after-divider');

  if (!scrollRange || !overlayTeeth || !dividerLine) return;

  function handleCompareChange() {
    const val = scrollRange?.value || '50';
    overlayTeeth.style.width = `${val}%`;
    dividerLine.style.left = `${val}%`;
  }

  scrollRange.addEventListener('input', handleCompareChange);
  scrollRange.addEventListener('change', handleCompareChange);
}

// ============================================================
// PATIENT TESTIMONIAL CAROUSEL SLIDER BLOCK
// ============================================================
function renderTestimonials() {
  const quoteEl = document.getElementById('review-quote');
  const authorEl = document.getElementById('review-author');
  const metaEl = document.getElementById('review-meta');
  const starsEl = document.getElementById('review-stars-group');
  const indicatorEl = document.getElementById('review-carousel-indicator');

  const curr = REVIEWS[currentReviewIndex];
  if (!curr) return;

  if (quoteEl) quoteEl.innerText = `"${curr.comment}"`;
  if (authorEl) authorEl.innerText = curr.patientName;
  if (metaEl) metaEl.innerText = `Completed: ${curr.treatment} • Finished ${curr.date}`;

  if (starsEl) {
    starsEl.innerHTML = '';
    for (let i = 0; i < curr.rating; i++) {
      const star = document.createElement('i');
      star.setAttribute('data-lucide', 'star');
      star.className = 'w-4 h-4 fill-current text-amber-500 stroke-none';
      starsEl.appendChild(star);
    }
  }

  if (indicatorEl) {
    indicatorEl.innerText = `Review ${currentReviewIndex + 1} of ${REVIEWS.length}`;
  }

  refreshIcons();
}

// ============================================================
// PATIENT TESTIMONIAL PREV / NEXT SETUP
// ============================================================
function setupTestimonials() {
  const btnPrev = document.getElementById('review-btn-prev');
  const btnNext = document.getElementById('review-btn-next');

  btnPrev?.addEventListener('click', () => {
    currentReviewIndex = (currentReviewIndex - 1 + REVIEWS.length) % REVIEWS.length;
    renderTestimonials();
  });

  btnNext?.addEventListener('click', () => {
    currentReviewIndex = (currentReviewIndex + 1) % REVIEWS.length;
    renderTestimonials();
  });

  renderTestimonials();
}

// ============================================================
// FAQ CONCERTINA/ACCORDION GENERATOR
// ============================================================
function setupFAQs() {
  const container = document.getElementById('faq-accordion-group');
  if (!container) return;

  container.innerHTML = '';

  FAQS.forEach((faq, idx) => {
    const item = document.createElement('div');
    item.className = 'bg-white rounded-2xl border border-gray-150/70 shadow-xs overflow-hidden transition-all';
    
    // Header trigger
    item.innerHTML = `
      <button type="button" class="faq-trigger w-full px-5 py-4 text-left flex justify-between items-center gap-3 font-semibold text-gray-900 text-xs sm:text-sm hover:bg-gray-50/50 cursor-pointer" data-target-id="${faq.id}">
        <span class="flex items-center gap-2">
          <span class="font-mono text-teal-650 text-xs">${String(idx + 1).padStart(2, '0')}</span>
          <span>${faq.question}</span>
        </span>
        <i data-lucide="chevron-down" class="faq-chevron w-4 h-4 text-gray-400 transition-transform"></i>
      </button>
      <div id="${faq.id}" class="faq-content hidden px-5 pb-5 pt-1 text-xs text-gray-650 text-gray-600 leading-relaxed border-t border-gray-100/30">
        ${faq.answer}
      </div>
    `;

    const button = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const chevron = item.querySelector('.faq-chevron');

    button?.addEventListener('click', () => {
      const isCollapsed = content?.classList.contains('hidden');
      
      document.querySelectorAll('.faq-content').forEach(el => el.classList.add('hidden'));
      document.querySelectorAll('.faq-chevron').forEach(el => el.classList.remove('rotate-180'));

      if (isCollapsed) {
        content?.classList.remove('hidden');
        chevron?.classList.add('rotate-180');
      } else {
        content?.classList.add('hidden');
        chevron?.classList.remove('rotate-180');
      }
    });

    container.appendChild(item);
  });

  refreshIcons();
}

// ============================================================
// INITIAL ASSEMBLY ENTRY POINT
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupTriageSystem();
  renderTreatmentCalculator();
  setupCostEstimator();
  setupScheduleVerifier();
  setupBookingSystem();
  setupWhiteningSimulator();
  setupTestimonials();
  setupFAQs();
});
