/* ============================================
   Doctor Finder Pro — Symptom Finder
   Maps symptoms/illnesses to departments & doctors
   ============================================ */

const SYMPTOM_MAP = {
  "cardiology": [
    "heart", "cardio", "chest pain", "bp", "blood pressure", "palpitation", "valve", "block", "heart attack", "heartbeat", "pressure",
    "ব্যথা", "বুক ধরফর", "বুক ব্যথা", "বুক ব্যাথা", "হাই প্রেসার", "হার্ট", "হৃদরোগ", "বুক ধড়ফড় করা", "বুক ধড়ফড়", "তীব্র বুকে ব্যথা", "বুকে ব্যথা",
    "buk betha", "buker betha", "buker batha", "buk batha", "buke betha", "buke batha", "buk dhorphor kora", "buk dhorphor", "tibro buke betha", "chest pain"
  ],
  "neurology": [
    "brain", "neurology", "headache", "migraine", "stroke", "paralysis", "nerve", "spine", "dizziness", "seizure", "epilepsy", "dizzy",
    "মাথা ব্যথা", "মাথা ব্যাথা", "স্ট্রোক", "প্যারালাইসিস", "মাথা ঘোরে", "মস্তিষ্ক", "স্নায়ু", "মাথা ঘোরানো", "অজ্ঞান হয়ে যাওয়া", "হাত-পা কাঁপা", "অবশ লাগা", "অবশ", "শরীরের একপাশ অবশ", "হঠাৎ শরীরের একপাশ অবশ হয়ে যাওয়া",
    "matha ghorano", "ognan hoye jawa", "ognan", "hat-pa kapa", "obosh laga", "obosh", "matha betha", "matha batha", "mathabatha", "mathabetha", "stroke", "paralysis", "hotat shorirer ekpash obosh hoye jawa"
  ],
  "pediatrics": [
    "child", "baby", "kid", "newborn", "vaccination", "pediatric", "infant", "nutrition", 
    "বাচ্চা", "শিশু", "টিকা", "বাচ্চার জ্বর", "নবজাতক", 
    "baccha", "sishu", "baby", "kid", "tika", "child"
  ],
  "orthopedics": [
    "bone", "joint", "fracture", "ortho", "muscle", "back pain", "knee", "arthritis", "ligament", 
    "হাড়", "পিঠ ব্যথা", "কোমর ব্যথা", "হাঁটু", "ভাঙা", "বাতের ব্যথা", "অর্থোপেডিকস", "কোমর ব্যাথা", "পিঠ ব্যাথা", "হাঁটু ব্যথা", "জয়েন্টে জয়েন্টে ব্যথা", "জয়েন্ট ফুলে যাওয়া", "ঘাড় ব্যথা", "পেশিতে টান লাগা", "পেশিতে টান", "পিঠ বা কোমর ব্যথা",
    "harr betha", "komor betha", "komor batha", "pith betha", "pith batha", "knee betha", "knee batha", "bone betha", "fracture", "arthritis", "gath betha", "pith ba komor betha", "hatu betha", "joint e joint e betha", "joint phule jawa", "ghar betha", "peshite tan laga", "peshite tan"
  ],
  "gynecology": [
    "female", "woman", "pregnancy", "period", "menstrual", "delivery", "uterus", "ovary", "gynee", 
    "গর্ভবতী", "অনিয়মিত পিরিয়ড", "মহিলা", "ডেলিভারি", "গর্ভধারণ", "স্ত্রীরোগ", 
    "pregnancy", "period", "perioder somossa", "baca hobe", "delivary", "gynocology", "gynae", "meye", "nari"
  ],
  "dermatology": [
    "skin", "hair", "nail", "rash", "acne", "allergy", "itching", "eczema", "dermatology", 
    "ব্রণ", "চুলকানি", "চামড়া", "চুল পড়া", "এলার্জি", "ত্বক", "ত্বকে চুলকানি", "র‍্যাশ", "লালচে দাগ", "ত্বক খসখসে হয়ে যাওয়া", "ত্বক খসখসে", "নখে ইনফেকশন", "রযাশ", "রযাশ বা লালচে দাগ",
    "skin betha", "chulkani", "bron", "chul pora", "allergy", "skin disease", "skin", "tpoke chulkani", "rash", "lalche dag", "tok khoshkhoshe hoye jawa", "chul pore jawa", "nokhe infection", "rash ba lalche dag"
  ],
  "ophthalmology": [
    "eye", "vision", "blindness", "cataract", "glasses", "cornea", "ophthalmology", 
    "চোখ", "চশমা", "ঝাপসা দেখা", "চোখে ছানি", "চক্ষু", "চোখে ঝাপসা দেখা", "চোখ লাল হওয়া", "চোখ লাল", "জল পড়া", "চোখ লাল হওয়া বা জল পড়া",
    "chokh", "chokhe betha", "chokh lal", "chashma", "eye test", "eye", "choke jhapsa dekha", "chokh lal howa", "jol pora", "chokh lal howa ba jol pora"
  ],
  "ent": [
    "ear", "nose", "throat", "tonsil", "sinus", "voice", "hearing", "ent", 
    "কান", "নাক", "গলা", "টনসিল", "সাইনাস", "কান ব্যথা", "নাক ডাকা", "কানে কম শোনা", "কান ভো ভো করা", "কান দিয়ে পুঁজ পড়া", "নাক বন্ধ থাকা", "গলা বসে যাওয়া", "কানে কম শোনা বা কান ভো ভো করা",
    "kan betha", "nak betha", "gola betha", "tonsil", "sinus", "kan", "nak", "gola", "kane kom shona", "kan bho bho kora", "kan diye puj pora", "nak bondho thaka", "gola bose jawa", "kane kom shona ba kan bho bho kora"
  ],
  "psychiatry": [
    "mental", "depression", "anxiety", "sleep", "stress", "behavior", "bipolar", "psychiatry", 
    "ডিপ্রেশন", "উদ্বেগ", "ঘুম হয় না", "মানসিক", "হতাশা", "অতিরিক্ত দুশ্চিন্তা", "ঘুম না হওয়া", "অনিদ্রা", "মেজাজ খিটখিটে থাকা", "মেজাজ খিটখিটে", "ঘুম না হওয়া (অনিদ্রা)",
    "depression", "anxiety", "tension", "ghum hoy na", "ghumer somossa", "chinta", "mental", "otiriktok duschinta", "ghum na howa", "onidra", "mejaj khitkhite thaka", "mejaj khitkhite", "ghum na howa (onidra)"
  ],
  "psychology": [
    "counseling", "therapy", "mental health", "relationship", "trauma", "psychology", 
    "কাউন্সেলিং", "থেরাপি", "পারিবারিক সমস্যা", "মনোবিজ্ঞান", 
    "counseling", "relationship", "jhamela", "stress", "therapy"
  ],
  "sexology": [
    "sexual", "erection", "libido", "fertility", "semen", "sexology", 
    "যৌন সমস্যা", "যৌন দুর্বলতা", "উত্তেজনা", "বন্ধ্যাত্ব", "ধাতু দুর্বলতা", 
    "sexual", "sex", "sexer somossa", "durbolota", "shorir durbol", "fertility"
  ],
  "endocrinology": [
    "diabetes", "thyroid", "hormone", "metabolism", "insulin", "endocrinology", 
    "ডায়াবেটিস", "থাইরয়েড", "হরমোন", "মেটাবলিজম", 
    "diabetes", "diabetis", "thyroid", "hormon"
  ],
  "gastroenterology": [
    "stomach", "digestion", "liver", "acidity", "gas", "gastric", "diarrhea", "vomit", "gastroenterology", 
    "পেট", "লিভার", "গ্যাস্ট্রিক", "বমি", "ডায়রিয়া", "পেট ব্যথা", "বদহজম", "বুক জ্বালাপোড়া", "বমি বমি ভাব", "বমি হওয়া", "পাতলা পায়খানা", "কোষ্ঠকাঠিন্য", "খাবারে অরুচি", "পেট ফাঁপা", "গ্যাস্ট্রিক বা বুক জ্বালাপোড়া", "বমি বমি ভাব বা বমি হওয়া", "ডায়রিয়া (পাতলা পায়খানা)",
    "pet betha", "pet batha", "gas", "gastric", "vomiting", "vomit", "diaria", "diarria", "acidity", "gastric ba buk jwalapora", "buk jwalapora", "bomi bomi bhab", "bomi howa", "diarrhoea", "patla paikhana", "koshthokathinno", "khabare oruchi", "pet phapa", "bomi bomi bhab ba bomi howa", "diarrhoea (patla paikhana)"
  ],
  "oncology": [
    "cancer", "tumor", "chemotherapy", "oncology", "biopsy", 
    "ক্যান্সার", "টিউমার", "কিমোথেরাপি", "অনকোলজি", 
    "cancer", "tumor", "chemo"
  ],
  "urology": [
    "urine", "kidney stone", "bladder", "prostate", "urinary", "urology", 
    "প্রস্রাব", "কিডনিতে পাথর", "প্রোস্টেট", "ইউরোলজি", 
    "prossrab", "kidney pathor", "prostrate", "urine"
  ],
  "pulmonology": [
    "lungs", "asthma", "breathing", "cough", "chest", "tuberculosis", "pulmonology", 
    "ফুসফুস", "অ্যাজমা", "শ্বাসকষ্ট", "কাশি", "হাঁপানি", "দম আটকে আসা", "দীর্ঘস্থায়ী কাশি",
    "breath", "shash kosto", "shaskosto", "kashi", "kash", "asthma", "cough", "shashkoshto", "dom atke asha", "dirghosthayi kashi"
  ],
  "nephrology": [
    "kidney", "dialysis", "renal", "nephrology", "urine infection", 
    "কিডনি", "ডায়ালিসিস", "নেফ্রোলজি", 
    "kidney betha", "kidney somossa", "dialysis"
  ],
  "dental": [
    "teeth", "tooth", "gum", "dental", "cavity", "braces", "mouth", 
    "দাঁত", "মাড়ি", "দাঁত ব্যথা", "ডেন্টাল", 
    "dath betha", "dat betha", "gum bleeding", "tooth", "teeth"
  ],
  "general-medicine": [
    "fever", "cold", "cough", "headache", "body pain", "general health", "checkup", 
    "জ্বর", "সর্দি", "ঠান্ডা", "গা ব্যথা", "মেডিসিন", "গলা ব্যথা", "শরীর ব্যথা", "দুর্বলতা", "ক্লান্তি",
    "jhor", "jor", "kashi", "kash", "shordi", "shordi kashi", "shorir betha", "fever", "cough", "cold", "sordi", "gola betha", "matha betha", "shorir betha", "durbolota", "klanti", "jwor"
  ],
  "emergency": [
    "accident", "emergency", "critical", "trauma", "poisoning", "bleeding", 
    "জরুরী", "দুর্ঘটনা", "রক্তপাত", "ইমার্জেন্সি", "তীব্র বুকে ব্যথা", "শরীরের একপাশ অবশ", "কথা জড়িয়ে যাওয়া", "তীব্র শ্বাসকষ্ট", "অনবরত রক্তক্ষরণ", "প্রচণ্ড খিঁচুনি",
    "emergency", "accident", "rokto porse", "injury", "tibro buke betha", "hotat shorirer ekpash obosh hoye jawa", "kotha joriye jawa", "tibro shashkoshto", "onoboroto roktokhoron", "hotat prochondo khichuni"
  ]
};

// Map department key to user-friendly label
const DEPT_LABELS = {
  "general-medicine": "General Medicine (সাধারণ মেডিসিন)",
  "cardiology": "Cardiology (কার্ডিওলজি)",
  "neurology": "Neurology (নিউরোলোজি)",
  "orthopedics": "Orthopedics (অর্থোপেডিকস)",
  "pediatrics": "Pediatrics (শিশু বিভাগ)",
  "gynecology": "Gynecology (গাইনিকোলজি)",
  "dermatology": "Dermatology (চর্মরোগ)",
  "ophthalmology": "Ophthalmology (চক্ষু রোগ)",
  "ent": "ENT (নাক, কান, গলা)",
  "psychiatry": "Psychiatry (মানসিক রোগ)",
  "psychology": "Psychology (মনোবিজ্ঞান)",
  "sexology": "Sexology (যৌন রোগ)",
  "endocrinology": "Endocrinology (এন্ডোক্রাইনোলজি)",
  "gastroenterology": "Gastroenterology (গ্যাস্ট্রোএন্টারোলজি)",
  "oncology": "Oncology (ক্যান্সার)",
  "urology": "Urology (ইউরোলজি)",
  "pulmonology": "Pulmonology (ফুসফুস ও বক্ষব্যাধি)",
  "nephrology": "Nephrology (কিডনি)",
  "dental": "Dental (দন্ত রোগ)",
  "emergency": "Emergency (জরুরী বিভাগ)"
};

// Normalize spelling variation of target text/query for robust comparison
function normalizeString(str) {
  if (!str) return "";
  let s = str.toLowerCase().trim();

  // Normalize Bangla spelling variants of betha/batha to "ব্যথা"
  s = s.replace(/ব্যাথা/g, 'ব্যথা')
       .replace(/বেথা/g, 'ব্যথা')
       .replace(/ব্যার্থ/g, 'ব্যথা')
       .replace(/ব্যাথ্যা/g, 'ব্যথা');

  // Normalize Banglish spelling variants of betha/batha to "batha"
  s = s.replace(/betha/g, 'batha')
       .replace(/bethya/g, 'batha')
       .replace(/bathya/g, 'batha')
       .replace(/beta/g, 'batha')
       .replace(/bata/g, 'batha');

  // Suffix normalization (Bangla)
  s = s.replace(/বুকে/g, 'বুক')
       .replace(/পেটে/g, 'পেট')
       .replace(/মাথায়/g, 'মাথা')
       .replace(/চোখে/g, 'চোখ')
       .replace(/কানে/g, 'কান')
       .replace(/গলায়/g, 'গলা')
       .replace(/হাঁটুতে/g, 'হাঁটু')
       .replace(/পিঠে/g, 'পিঠ')
       .replace(/কোমরে/g, 'কোমর')
       .replace(/ঘাড়ে/g, 'ঘাড়')
       .replace(/নখে/g, 'নখ')
       .replace(/ত্বকে/g, 'ত্বক');

  // Suffix normalization (Banglish)
  s = s.replace(/buker/g, 'buk')
       .replace(/buke/g, 'buk')
       .replace(/peter/g, 'pet')
       .replace(/pete/g, 'pet')
       .replace(/mathar/g, 'matha')
       .replace(/mathay/g, 'matha')
       .replace(/chokher/g, 'chokh')
       .replace(/chokhe/g, 'chokh')
       .replace(/kaner/g, 'kan')
       .replace(/kane/g, 'kan')
       .replace(/golar/g, 'gola')
       .replace(/golay/g, 'gola')
       .replace(/hatur/g, 'hatu')
       .replace(/hatute/g, 'hatu')
       .replace(/pither/g, 'pith')
       .replace(/pithe/g, 'pith')
       .replace(/komorer/g, 'komor')
       .replace(/komore/g, 'komor')
       .replace(/gharer/g, 'ghar')
       .replace(/ghare/g, 'ghar')
       .replace(/nokher/g, 'nokh')
       .replace(/nokhe/g, 'nokh')
       .replace(/tpoke/g, 'tok')
       .replace(/toke/g, 'tok')
       .replace(/jointer/g, 'joint')
       .replace(/jointe/g, 'joint');

  // Normalize other common terms
  s = s.replace(/shash/g, 'shas')
       .replace(/shordi/g, 'sordi')
       .replace(/jwor/g, 'jhor')
       .replace(/jor/g, 'jhor')
       .replace(/acidity/g, 'gas')
       .replace(/dath/g, 'dat')
       .replace(/teeth/g, 'dat')
       .replace(/tooth/g, 'dat')
       .replace(/kids/g, 'baccha')
       .replace(/kid/g, 'baccha')
       .replace(/baby/g, 'baccha')
       .replace(/child/g, 'baccha');

  return s;
}

document.addEventListener('DOMContentLoaded', () => {
  const symptomInput = document.getElementById('symptom-input');
  const resultsContainer = document.getElementById('symptom-results');
  const pillsContainer = document.getElementById('dept-pills-container');
  const doctorsGrid = document.getElementById('symptom-doctors-grid');
  const aiSearchBtn = document.getElementById('ai-search-btn');
  const apiKeyInput = document.getElementById('ai-api-key');
  const aiApiConfirmBtn = document.getElementById('ai-api-confirm-btn');

  if (!symptomInput || !aiSearchBtn) return;

  // Load API key from localStorage for convenience
  const savedApiKey = localStorage.getItem('openRouterApiKey');
  if (savedApiKey && apiKeyInput) {
    apiKeyInput.value = savedApiKey;
  }

  // Check if backend already has API key, if not auto-send from localStorage
  fetch('/api/ai-key/status')
    .then(r => r.json())
    .then(data => {
      if (data.hasKey && aiApiConfirmBtn) {
        aiApiConfirmBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Key Active';
        aiApiConfirmBtn.style.background = 'var(--primary)';
        aiApiConfirmBtn.style.color = '#fff';
        aiApiConfirmBtn.style.borderColor = 'var(--primary)';
      } else if (savedApiKey) {
        // Auto-send saved key to server on page load
        fetch('/api/ai-key', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ apiKey: savedApiKey })
        }).then(r => r.json()).then(d => {
          if (d.success && aiApiConfirmBtn) {
            aiApiConfirmBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Key Active';
            aiApiConfirmBtn.style.background = 'var(--primary)';
            aiApiConfirmBtn.style.color = '#fff';
            aiApiConfirmBtn.style.borderColor = 'var(--primary)';
          }
        }).catch(() => {});
      }
    })
    .catch(() => {});

  // Toast helper
  function showToast(message, type) {
    const existing = document.querySelector('.ai-toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'ai-toast';
    const bgColor = type === 'success' ? '#10B981' : type === 'error' ? '#EF4444' : '#F59E0B';
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:' + bgColor + ';color:#fff;padding:12px 20px;border-radius:12px;font-size:13px;font-weight:600;z-index:9999;box-shadow:0 8px 30px rgba(0,0,0,0.2);animation:slideInRight 0.3s ease;display:flex;align-items:center;gap:8px;';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function() { toast.style.animation = 'slideOutRight 0.3s ease forwards'; setTimeout(function() { toast.remove(); }, 300); }, 3000);
  }

  // Confirm API Key — send to backend
  if (aiApiConfirmBtn && apiKeyInput) {
    aiApiConfirmBtn.addEventListener('click', async () => {
      const key = apiKeyInput.value.trim();
      if (!key) {
        showToast('Please enter an API key first.', 'warning');
        return;
      }

      aiApiConfirmBtn.disabled = true;
      aiApiConfirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Verifying...';

      try {
        const res = await fetch('/api/ai-key', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ apiKey: key })
        });
        const data = await res.json();

        if (res.ok) {
          localStorage.setItem('openRouterApiKey', key);
          aiApiConfirmBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Key Active';
          aiApiConfirmBtn.style.background = 'var(--primary)';
          aiApiConfirmBtn.style.color = '#fff';
          aiApiConfirmBtn.style.borderColor = 'var(--primary)';
          showToast('API Key saved to server!', 'success');
        } else {
          aiApiConfirmBtn.innerHTML = '<i class="fa-solid fa-check"></i> Confirm API Key';
          showToast(data.error || 'Failed to save key.', 'error');
        }
      } catch (err) {
        aiApiConfirmBtn.innerHTML = '<i class="fa-solid fa-check"></i> Confirm API Key';
        showToast('Server connection error.', 'error');
      }
      aiApiConfirmBtn.disabled = false;
    });
  }

  // AI Search — calls backend proxy
  const performAISearch = async () => {
    const rawQuery = symptomInput.value.trim();

    if (!rawQuery) {
      showToast('Please enter your symptoms first.', 'warning');
      return;
    }

    // Show loading state
    resultsContainer.style.display = 'block';
    pillsContainer.innerHTML = '<div style="display:flex;align-items:center;gap:10px;padding:8px 0;"><div style="width:24px;height:24px;border:3px solid var(--border);border-top-color:var(--primary);border-radius:50%;animation:spin 0.6s linear infinite;"></div><span style="color:var(--primary);font-weight:600;font-size:14px;">AI is analyzing your symptoms...</span></div>';
    doctorsGrid.innerHTML = '';
    aiSearchBtn.disabled = true;
    aiSearchBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Searching...';

    try {
      // Always send API key from localStorage as fallback
      const localKey = apiKeyInput ? apiKeyInput.value.trim() : (localStorage.getItem('openRouterApiKey') || '');
      const response = await fetch('/api/ai-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: rawQuery, apiKey: localKey })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'AI search failed.');
      }

      if (!data.doctors || data.doctors.length === 0) {
        throw new Error('No doctor recommendation received.');
      }

      const d = data.doctors[0];

      pillsContainer.innerHTML = '<span style="background:var(--primary);color:#ffffff;display:inline-flex;align-items:center;gap:6px;font-weight:600;padding:6px 16px;border-radius:50px;font-size:13px;"><i class="fa-solid fa-robot"></i> AI Recommended: ' + d.specialty + '</span>';

      const escName = d.name ? d.name.replace(/"/g, '&quot;') : 'Doctor';
      const status = d.status || 'free';
      const statusLabel = status === 'busy' ? 'Busy' : status === 'on-leave' ? 'On Leave' : 'Free';

      doctorsGrid.innerHTML = '<div class="doctor-card detailed" data-name="' + escName + '" data-status="' + status + '">' +
        '<span class="availability-badge ' + status + '">' + statusLabel + '</span>' +
        '<div class="doctor-photo-row"><div class="doctor-photo"><i class="fa-solid fa-user-doctor"></i></div></div>' +
        '<div class="doctor-name">' + d.name + '</div>' +
        '<div class="doctor-rating">★ ' + (d.rating || '4.8') + ' <span>(' + (d.reviews || '100') + ' reviews)</span></div>' +
        '<div class="doctor-specialty">' + d.specialty + '</div>' +
        '<div class="doctor-qualifications">' + d.qualifications + ' · ' + d.experience + '</div>' +
        '<div class="doctor-divider"></div>' +
        '<div class="doctor-info-rows">' +
          '<div class="info-row"><i class="fa-regular fa-calendar"></i><span>' + d.schedule + '</span></div>' +
          '<div class="info-row"><i class="fa-solid fa-hospital"></i><span>' + d.hospital + ', ' + d.location + '</span></div>' +
          '<div class="info-row"><i class="fa-solid fa-bangladeshi-taka-sign"></i><span>' + d.fee + ' per consultation</span></div>' +
        '</div>' +
        '<button class="btn-book" onclick="alert(\'Calling ' + escName + '...\')"><i class="fa-solid fa-phone"></i> Book / Contact</button>' +
      '</div>';

    } catch (err) {
      console.error('AI Search Error:', err);
      pillsContainer.innerHTML = '';
      doctorsGrid.innerHTML = '<div class="no-results" style="padding:20px 0;text-align:center;">' +
        '<i class="fa-solid fa-triangle-exclamation" style="font-size:32px;color:#EF4444;margin-bottom:8px;"></i>' +
        '<p style="color:#EF4444;font-weight:600;">' + err.message + '</p>' +
        '<p style="color:var(--text-muted);font-size:12px;margin-top:6px;">Make sure your API Key is confirmed and try again.</p>' +
      '</div>';
    }

    aiSearchBtn.disabled = false;
    aiSearchBtn.innerHTML = '<i class="fa-solid fa-robot"></i> AI Search';
  };

  aiSearchBtn.addEventListener('click', performAISearch);

  symptomInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      performAISearch();
    }
  });
});
