/**
 * VitalFlow — Premium Health & Fitness App
 * Main JavaScript Application Logic
 */

// === Application Data ===

// Motivational Quotes
const quotes = [
    { text: "The only bad workout is the one that didn't happen.", author: "Unknown" },
    { text: "It never gets easier, you just get stronger.", author: "Greg LeMond" },
    { text: "What seems impossible today will one day become your warm-up.", author: "Unknown" },
    { text: "Don't stop when you're tired. Stop when you're done.", author: "David Goggins" },
    { text: "Your body can stand almost anything. It's your mind that you have to convince.", author: "Unknown" },
    { text: "The hard part isn't getting your body in shape. The hard part is getting your mind in shape.", author: "Brie Brie" },
    { text: "Success starts with self-discipline.", author: "Unknown" },
    { text: "Push yourself because no one else is going to do it for you.", author: "Unknown" },
    { text: "A one hour workout is 4% of your day. No excuses.", author: "Unknown" },
    { text: "Clear your mind of can't.", author: "Samuel Johnson" }
];

// Workout Data
const workouts = {
    strength: [
        { name: "Barbell Bench Press", sets: 4, reps: "8-10", rest: "90s", diff: "Intermediate", muscles: ["Chest", "Triceps", "Shoulders"], calories: 150, details: "Lie on a flat bench. Grip the bar slightly wider than shoulder-width. Lower the bar to your mid-chest, then press back up powerfully." },
        { name: "Squats", sets: 4, reps: "8-12", rest: "120s", diff: "Intermediate", muscles: ["Quads", "Glutes", "Core"], calories: 200, details: "Stand with feet shoulder-width apart. Keep chest up and back straight. Lower your hips back and down until thighs are parallel to the floor, then drive back up." },
        { name: "Deadlifts", sets: 3, reps: "5-8", rest: "120s", diff: "Advanced", muscles: ["Hamstrings", "Back", "Glutes", "Core"], calories: 220, details: "Stand with mid-foot under the bar. Hinge at hips and grip the bar. Keep back straight, lift chest, and stand up by driving through your heels." },
        { name: "Pull-ups", sets: 3, reps: "To failure", rest: "90s", diff: "Intermediate", muscles: ["Lats", "Biceps", "Upper Back"], calories: 120, details: "Grip the pull-up bar with an overhand grip slightly wider than shoulder-width. Pull yourself up until your chin is over the bar, then lower with control." }
    ],
    cardio: [
        { name: "HIIT Sprint Intervals", sets: 1, reps: "15 mins", rest: "N/A", diff: "Advanced", muscles: ["Full Body", "Cardio"], calories: 250, details: "Warm up for 3 mins. Sprint at maximum effort for 30 seconds, walk/jog for 60 seconds. Repeat 8 times. Cool down for 3 mins." },
        { name: "Jump Rope", sets: 5, reps: "3 mins", rest: "60s", diff: "Beginner", muscles: ["Calves", "Shoulders", "Cardio"], calories: 200, details: "Keep elbows close to your sides and turn the rope with your wrists. Jump just high enough to clear the rope." },
        { name: "Cycling", sets: 1, reps: "30 mins", rest: "N/A", diff: "Beginner", muscles: ["Quads", "Cardio"], calories: 300, details: "Maintain a steady, moderate pace on a stationary bike or outdoors. Keep resistance moderate." }
    ],
    yoga: [
        { name: "Sun Salutation Sequence", sets: 5, reps: "Flow", rest: "N/A", diff: "Beginner", muscles: ["Full Body", "Flexibility"], calories: 80, details: "Start in Mountain Pose. Inhale arms up, exhale fold forward. Step back to plank, lower down, inhale to Cobra, exhale to Downward Dog. Step forward and rise." },
        { name: "Warrior Series", sets: 3, reps: "Hold 30s", rest: "30s", diff: "Intermediate", muscles: ["Legs", "Core", "Balance"], calories: 60, details: "Flow through Warrior I, Warrior II, and Warrior III on both sides. Focus on deep breathing and stable grounding through the feet." }
    ],
    core: [
        { name: "Plank", sets: 3, reps: "60s", rest: "45s", diff: "Beginner", muscles: ["Core", "Shoulders"], calories: 40, details: "Support your body on your forearms and toes. Keep your body in a straight line from head to heels. Squeeze glutes and brace core." },
        { name: "Russian Twists", sets: 3, reps: "20 per side", rest: "45s", diff: "Intermediate", muscles: ["Obliques", "Core"], calories: 50, details: "Sit on the floor with knees bent, feet slightly off the ground. Lean back slightly and twist your torso side to side, touching the ground on each side." },
        { name: "Leg Raises", sets: 3, reps: "15", rest: "45s", diff: "Beginner", muscles: ["Lower Abs"], calories: 45, details: "Lie on your back with legs straight. Keeping legs straight, lift them until they point at the ceiling, then slowly lower them without touching the floor." }
    ]
};

// Body Diet Data (Weekly Plan)
const bodyDiet = {
    monday: {
        totalCal: 2250, totalProtein: 160, totalCarbs: 240, totalFats: 70,
        meals: [
            { time: "07:30", type: "Breakfast", name: "Oatmeal & Protein", items: ["1 cup cooked oatmeal", "1 scoop whey protein", "1/2 cup mixed berries", "1 tbsp chia seeds"], calories: 420, protein: 32, carbs: 55, fats: 8, tip: "Mix protein powder after oatmeal is cooked to prevent clumping." },
            { time: "10:30", type: "Snack", name: "Greek Yogurt", items: ["1 cup non-fat Greek yogurt", "1 oz almonds"], calories: 260, protein: 24, carbs: 12, fats: 14, tip: "Use plain yogurt to avoid added sugars." },
            { time: "13:30", type: "Lunch", name: "Chicken Quinoa Bowl", items: ["6 oz grilled chicken breast", "1 cup cooked quinoa", "1 cup roasted broccoli", "1 tbsp olive oil"], calories: 610, protein: 55, carbs: 45, fats: 22, tip: "Cook a large batch of quinoa for the week." },
            { time: "16:30", type: "Snack", name: "Apple & Peanut Butter", items: ["1 medium apple", "2 tbsp natural peanut butter"], calories: 280, protein: 8, carbs: 25, fats: 16, tip: "" },
            { time: "19:30", type: "Dinner", name: "Salmon & Sweet Potato", items: ["5 oz baked salmon", "1 medium baked sweet potato", "1 cup asparagus"], calories: 530, protein: 35, carbs: 35, fats: 25, tip: "Bake salmon at 400°F for 12-15 mins." },
            { time: "21:30", type: "Snack", name: "Casein Shake", items: ["1 scoop casein protein", "Water"], calories: 120, protein: 25, carbs: 3, fats: 1, tip: "Casein digests slowly, perfect before bed." }
        ]
    },
    tuesday: {
        totalCal: 2180, totalProtein: 155, totalCarbs: 230, totalFats: 75,
        meals: [
            { time: "07:30", type: "Breakfast", name: "Egg Scramble", items: ["3 whole eggs", "2 egg whites", "Spinach & tomatoes", "1 slice whole wheat toast"], calories: 380, protein: 30, carbs: 20, fats: 18, tip: "Cook eggs with a light spray of olive oil." },
            { time: "10:30", type: "Snack", name: "Protein Shake", items: ["1 scoop whey", "1 banana", "Water"], calories: 220, protein: 25, carbs: 28, fats: 2, tip: "Blend with ice for a smoothie texture." },
            { time: "13:30", type: "Lunch", name: "Turkey Wrap", items: ["Whole wheat tortilla", "5 oz sliced turkey breast", "Lettuce, tomato, mustard", "Side salad"], calories: 450, protein: 40, carbs: 45, fats: 12, tip: "Choose low-sodium turkey." },
            { time: "16:30", type: "Snack", name: "Cottage Cheese & Pineapple", items: ["1 cup low-fat cottage cheese", "1/2 cup pineapple chunks"], calories: 200, protein: 28, carbs: 18, fats: 2, tip: "" },
            { time: "19:30", type: "Dinner", name: "Lean Steak & Rice", items: ["6 oz flank steak", "1 cup brown rice", "Green beans"], calories: 650, protein: 50, carbs: 55, fats: 22, tip: "Marinate steak in soy sauce, garlic, and lime juice." },
            { time: "21:30", type: "Snack", name: "Dark Chocolate", items: ["1 oz dark chocolate (85%+)"], calories: 170, protein: 2, carbs: 13, fats: 14, tip: "Rich in antioxidants." }
        ]
    }
    // Note: Other days would be populated similarly in a full app. We'll reuse Monday/Tuesday for demo.
};
// Map remaining days to Monday/Tuesday for demo purposes
bodyDiet.wednesday = bodyDiet.monday;
bodyDiet.thursday = bodyDiet.tuesday;
bodyDiet.friday = bodyDiet.monday;
bodyDiet.saturday = bodyDiet.tuesday;
bodyDiet.sunday = bodyDiet.monday;


// Brain Diet Data
const brainDiet = {
    score: 85,
    categories: [
        {
            name: "Memory Boosters",
            foods: [
                { name: "Blueberries", benefits: ["Memory", "Neuroprotection"], nutrients: ["Anthocyanins", "Vitamin C"], desc: "High in flavonoids that accumulate in the brain areas associated with memory.", science: "Studies show blueberry consumption delays cognitive decline by up to 2.5 years." },
                { name: "Walnuts", benefits: ["Memory", "Focus"], nutrients: ["DHA", "Vitamin E", "Polyphenols"], desc: "The only nut that contains a significant source of ALA Omega-3s.", science: "Higher walnut consumption is linked to improved cognitive test scores." }
            ]
        },
        {
            name: "Focus & Alertness",
            foods: [
                { name: "Green Tea (Matcha)", benefits: ["Focus", "Mood"], nutrients: ["L-Theanine", "Caffeine"], desc: "Provides calm, sustained focus without the jitters associated with coffee.", science: "L-theanine increases alpha-wave activity in the brain, inducing relaxation." },
                { name: "Dark Chocolate", benefits: ["Focus", "Neuroprotection"], nutrients: ["Flavonoids", "Caffeine", "Magnesium"], desc: "Improves blood flow to the brain and acts as a powerful antioxidant.", science: "Cocoa flavonoids can enhance plasticity and protect against cognitive decline." }
            ]
        },
        {
            name: "Mood & Brain Structure",
            foods: [
                { name: "Fatty Fish (Salmon)", benefits: ["Neuroprotection", "Mood"], nutrients: ["Omega-3 (EPA/DHA)", "Vitamin B12"], desc: "Essential for building brain and nerve cells, essential for learning.", science: "High omega-3 levels are linked to lower blood levels of beta-amyloid." },
                { name: "Broccoli", benefits: ["Memory", "Neuroprotection"], nutrients: ["Vitamin K", "Choline", "Sulforaphane"], desc: "Packed with powerful plant compounds, including antioxidants.", science: "Vitamin K is essential for forming sphingolipids, a type of fat densely packed into brain cells." }
            ]
        }
    ]
};

// State
let appState = {
    waterGlasses: 0,
    dailyGoalCalories: 2500,
    consumedCalories: 1850,
    dailyGoalProtein: 180,
    consumedProtein: 140,
    workoutStreak: 12,
    weightHistory: [75, 74.8, 74.5, 74.6, 74.2, 73.9, 73.5], // Last 7 weigh-ins
    userName: "Athlete",
    achievements: ["first_workout", "7_day_streak", "water_champ"]
};

let timerInterval;
let timerSeconds = 0;
let isTimerRunning = false;
let currentDay = 'monday';

// === Initialization ===
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    setupNavigation();
    setupMobileMenu();
    updateHeaderTime();
    setInterval(updateHeaderTime, 60000);
    
    // Load state from localStorage if exists (mocking here)
    const savedState = localStorage.getItem('vitalFlowState');
    if (savedState) {
        try { appState = JSON.parse(savedState); } catch (e) { console.error(e); }
    }
    
    document.getElementById('userName').textContent = appState.userName;

    // Initialize Timer first so window.openTimerModal is defined for render functions
    setupTimerModal();

    // Render Pages
    renderDashboard();
    renderWorkouts();
    renderBodyDiet();
    renderBrainDiet();
    renderProgress();
    setupBMICalculator();

    // Trigger initial animations
    setTimeout(updateProgressRings, 100);
}

// === Navigation ===
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = link.getAttribute('data-page');
            
            // Update Active Link
            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            // Update Active Page
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(`page-${targetPage}`).classList.add('active');

            // Close mobile menu if open
            closeMobileMenu();
            
            // Specific page triggers
            if(targetPage === 'progress') renderChart();
        });
    });
}

function setupMobileMenu() {
    const hamburger = document.getElementById('hamburgerBtn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        sidebar.classList.toggle('open');
        overlay.classList.toggle('visible');
    }

    hamburger.addEventListener('click', toggleMenu);
    overlay.addEventListener('click', toggleMenu);
    window.closeMobileMenu = () => {
        if(sidebar.classList.contains('open')) toggleMenu();
    };
}

function updateHeaderTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    document.getElementById('headerTime').textContent = timeString;
}

// === Dashboard ===
function renderDashboard() {
    const container = document.getElementById('page-dashboard');
    const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    
    const caloriesPct = (appState.consumedCalories / appState.dailyGoalCalories) * 100;
    const waterPct = (appState.waterGlasses / 8) * 100;
    
    let html = `
        <div class="page-header">
            <div class="greeting-date">${today}</div>
            <h2>Welcome back, ${appState.userName}!</h2>
            <p>Here's your overview for today.</p>
        </div>

        <div class="quote-card">
            <p class="quote-text">${randomQuote.text}</p>
            <span class="quote-author">— ${randomQuote.author}</span>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon calories">🔥</div>
                <div class="stat-value">${appState.consumedCalories}</div>
                <div class="stat-label">Calories Burned</div>
                <div class="stat-bar"><div class="stat-bar-fill calories-fill" style="width: ${Math.min(caloriesPct, 100)}%"></div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon water">💧</div>
                <div class="stat-value"><span id="waterCount">${appState.waterGlasses}</span>/8</div>
                <div class="stat-label">Glasses of Water</div>
                <div class="stat-bar"><div class="stat-bar-fill water-fill" id="waterBar" style="width: ${Math.min(waterPct, 100)}%"></div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon workouts">💪</div>
                <div class="stat-value">4/5</div>
                <div class="stat-label">Workouts this week</div>
                <div class="stat-bar"><div class="stat-bar-fill workouts-fill" style="width: 80%"></div></div>
            </div>
            <div class="stat-card">
                <div class="stat-icon streak">🔥</div>
                <div class="stat-value">${appState.workoutStreak} Days</div>
                <div class="stat-label">Current Streak</div>
                <div class="stat-bar"><div class="stat-bar-fill streak-fill" style="width: 100%"></div></div>
            </div>
        </div>

        <div class="section-grid">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Daily Goals Progress</h3>
                </div>
                <div class="progress-rings">
                    ${createRingSVG('Calories', appState.consumedCalories, appState.dailyGoalCalories, 'var(--danger)')}
                    ${createRingSVG('Protein', appState.consumedProtein, appState.dailyGoalProtein, 'var(--primary)')}
                    ${createRingSVG('Water', appState.waterGlasses, 8, 'var(--info)')}
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Today's Schedule</h3>
                </div>
                <div class="timeline">
                    <div class="timeline-item">
                        <div class="timeline-time">07:30 AM</div>
                        <div class="timeline-text">Breakfast - Oatmeal & Protein</div>
                    </div>
                    <div class="timeline-item workout-item">
                        <div class="timeline-time">09:00 AM</div>
                        <div class="timeline-text"><strong>Workout: Upper Body Strength</strong></div>
                    </div>
                    <div class="timeline-item">
                        <div class="timeline-time">13:30 PM</div>
                        <div class="timeline-text">Lunch - Chicken Quinoa Bowl</div>
                    </div>
                    <div class="timeline-item">
                        <div class="timeline-time">19:30 PM</div>
                        <div class="timeline-text">Dinner - Salmon & Sweet Potato</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Water Tracker</h3>
            </div>
            <div class="water-tracker" id="waterTracker">
                ${Array(8).fill(0).map((_, i) => `<div class="water-glass ${i < appState.waterGlasses ? 'filled' : ''}" data-index="${i}"></div>`).join('')}
            </div>
            <p style="text-align:center; font-size:0.8rem; color:var(--text-muted); margin-top:10px;">Click a glass to log water intake</p>
        </div>

        <button class="open-timer-btn" id="openTimerBtnDashboard" aria-label="Open Timer">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
        </button>
    `;
    container.innerHTML = html;

    // Water Tracker logic
    const glasses = container.querySelectorAll('.water-glass');
    glasses.forEach(glass => {
        glass.addEventListener('click', (e) => {
            const index = parseInt(e.target.getAttribute('data-index'));
            // If clicking an already filled glass, unfill it and above. If empty, fill it and below.
            if(glass.classList.contains('filled') && index === appState.waterGlasses -1) {
                 appState.waterGlasses = index;
            } else {
                 appState.waterGlasses = index + 1;
            }
            
            // Update UI
            glasses.forEach((g, i) => {
                if(i < appState.waterGlasses) g.classList.add('filled');
                else g.classList.remove('filled');
            });
            document.getElementById('waterCount').textContent = appState.waterGlasses;
            document.getElementById('waterBar').style.width = `${(appState.waterGlasses/8)*100}%`;
            updateProgressRings();
            saveState();
            
            if(appState.waterGlasses === 8) showToast('Daily water goal reached! Hydration master! 💧', 'info');
        });
    });

    document.getElementById('openTimerBtnDashboard').addEventListener('click', openTimerModal);
}

function createRingSVG(label, value, max, color) {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const percent = Math.min((value / max), 1);
    const offset = circumference - (percent * circumference);
    
    return `
    <div class="ring-container" id="ring-${label.toLowerCase()}">
        <div class="ring-wrapper">
            <svg width="100" height="100" viewBox="0 0 100 100">
                <circle class="ring-bg" cx="50" cy="50" r="${radius}"></circle>
                <circle class="ring-fill" cx="50" cy="50" r="${radius}" 
                        style="stroke: ${color}; stroke-dasharray: ${circumference}; stroke-dashoffset: ${offset};"></circle>
            </svg>
            <div class="ring-value">${Math.round(percent*100)}%</div>
        </div>
        <div class="ring-label">${label}</div>
    </div>`;
}

function updateProgressRings() {
    // Helper to animate rings if state changes
    const rings = [
        { id: 'ring-calories', val: appState.consumedCalories, max: appState.dailyGoalCalories },
        { id: 'ring-protein', val: appState.consumedProtein, max: appState.dailyGoalProtein },
        { id: 'ring-water', val: appState.waterGlasses, max: 8 }
    ];

    rings.forEach(ring => {
        const el = document.getElementById(ring.id);
        if(el) {
            const fill = el.querySelector('.ring-fill');
            const text = el.querySelector('.ring-value');
            const percent = Math.min((ring.val / ring.max), 1);
            const radius = 45;
            const circumference = 2 * Math.PI * radius;
            const offset = circumference - (percent * circumference);
            
            fill.style.strokeDashoffset = offset;
            text.textContent = `${Math.round(percent*100)}%`;
        }
    });
}

// === Workouts ===
function renderWorkouts() {
    const container = document.getElementById('page-workouts');
    let html = `
        <div class="page-header">
            <h2>Workout Library</h2>
            <p>Select a category to view exercises and routines.</p>
        </div>

        <div class="tabs" id="workoutTabs">
            <button class="tab-btn active" data-category="strength">Strength</button>
            <button class="tab-btn" data-category="cardio">Cardio & HIIT</button>
            <button class="tab-btn" data-category="yoga">Yoga & Mobility</button>
            <button class="tab-btn" data-category="core">Core</button>
        </div>

        <div class="section-grid" id="workoutContainer">
            <!-- Populated by JS -->
        </div>
    `;
    container.innerHTML = html;

    const tabs = container.querySelectorAll('.tab-btn');
    const workoutContainer = document.getElementById('workoutContainer');

    function loadCategory(cat) {
        let items = [];
        if(cat === 'cardio') items = workouts.cardio;
        else if(cat === 'yoga') items = workouts.yoga;
        else if(cat === 'core') items = workouts.core;
        else items = workouts.strength;

        workoutContainer.innerHTML = items.map((ex, index) => `
            <div class="exercise-card" style="animation-delay: ${index * 0.1}s">
                <div class="exercise-header">
                    <div class="exercise-name">${ex.name}</div>
                    <svg class="expand-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </div>
                <div class="exercise-meta">
                    <span class="difficulty-badge ${ex.diff.toLowerCase()}">${ex.diff}</span>
                    <span>⏱ ${ex.sets} sets x ${ex.reps}</span>
                    <span>⏳ Rest: ${ex.rest}</span>
                    <span>🔥 ~${ex.calories} kcal</span>
                </div>
                <div class="muscle-tags">
                    ${ex.muscles.map(m => `<span class="muscle-tag">${m}</span>`).join('')}
                </div>
                <div class="exercise-details">
                    <p><strong>Instructions:</strong> ${ex.details}</p>
                    <button class="btn btn-outline btn-block mt-3 start-exercise-timer" style="margin-top:12px;" data-rest="${parseInt(ex.rest) || 60}">
                        Start Rest Timer
                    </button>
                </div>
            </div>
        `).join('');

        // Add accordion logic
        const cards = workoutContainer.querySelectorAll('.exercise-card');
        cards.forEach(card => {
            const header = card.querySelector('.exercise-header');
            const details = card.querySelector('.exercise-details');
            const icon = card.querySelector('.expand-icon');
            
            header.addEventListener('click', () => {
                const isOpen = details.classList.contains('open');
                // Close all
                cards.forEach(c => {
                    c.querySelector('.exercise-details').classList.remove('open');
                    c.querySelector('.expand-icon').classList.remove('open');
                });
                // Toggle clicked
                if(!isOpen) {
                    details.classList.add('open');
                    icon.classList.add('open');
                }
            });

            // Start timer btn
            const timerBtn = card.querySelector('.start-exercise-timer');
            timerBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const restSecs = parseInt(timerBtn.getAttribute('data-rest'));
                openTimerModal(restSecs);
            });
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            loadCategory(tab.getAttribute('data-category'));
        });
    });

    loadCategory('strength');
}

// === Body Diet ===
function renderBodyDiet() {
    const container = document.getElementById('page-body-diet');
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    
    let html = `
        <div class="page-header">
            <h2>Body Diet Plan</h2>
            <p>Structured meals to fuel your workouts and recovery.</p>
        </div>

        <div class="day-selector">
            ${days.map(d => `<button class="day-btn ${d === currentDay ? 'active' : ''}" data-day="${d}">${d.charAt(0).toUpperCase() + d.slice(1)}</button>`).join('')}
        </div>

        <div id="dietContent">
            <!-- Populated dynamically -->
        </div>
    `;
    container.innerHTML = html;

    const dayBtns = container.querySelectorAll('.day-btn');
    
    function loadDay(dayStr) {
        currentDay = dayStr;
        const dietData = bodyDiet[dayStr] || bodyDiet.monday;
        const content = document.getElementById('dietContent');
        
        let dayHtml = `
            <div class="daily-totals">
                <div class="total-card">
                    <div class="total-label">Calories</div>
                    <div class="total-value" style="color:var(--danger)">${dietData.totalCal}</div>
                </div>
                <div class="total-card">
                    <div class="total-label">Protein</div>
                    <div class="total-value" style="color:var(--primary)">${dietData.totalProtein}g</div>
                </div>
                <div class="total-card">
                    <div class="total-label">Carbs</div>
                    <div class="total-value" style="color:var(--accent)">${dietData.totalCarbs}g</div>
                </div>
                <div class="total-card">
                    <div class="total-label">Fats</div>
                    <div class="total-value" style="color:var(--secondary)">${dietData.totalFats}g</div>
                </div>
            </div>
            
            <div class="section-grid">
                ${dietData.meals.map((meal, index) => {
                    const calPct = (meal.calories / 800) * 100;
                    const proPct = (meal.protein / 60) * 100;
                    const carbPct = (meal.carbs / 80) * 100;
                    const fatPct = (meal.fats / 30) * 100;
                    
                    return `
                    <div class="meal-card" style="animation-delay: ${index * 0.1}s">
                        <div class="meal-time">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            ${meal.time} - ${meal.type}
                        </div>
                        <div class="meal-name">${meal.name}</div>
                        <ul class="meal-items">
                            ${meal.items.map(item => `<li>${item}</li>`).join('')}
                        </ul>
                        <div class="macros">
                            <div class="macro">
                                <div class="macro-label">Cal</div>
                                <div class="macro-value">${meal.calories}</div>
                                <div class="macro-bar"><div class="macro-bar-fill cal" style="width: ${calPct}%"></div></div>
                            </div>
                            <div class="macro">
                                <div class="macro-label">Pro</div>
                                <div class="macro-value">${meal.protein}g</div>
                                <div class="macro-bar"><div class="macro-bar-fill protein" style="width: ${proPct}%"></div></div>
                            </div>
                            <div class="macro">
                                <div class="macro-label">Carb</div>
                                <div class="macro-value">${meal.carbs}g</div>
                                <div class="macro-bar"><div class="macro-bar-fill carbs" style="width: ${carbPct}%"></div></div>
                            </div>
                            <div class="macro">
                                <div class="macro-label">Fat</div>
                                <div class="macro-value">${meal.fats}g</div>
                                <div class="macro-bar"><div class="macro-bar-fill fats" style="width: ${fatPct}%"></div></div>
                            </div>
                        </div>
                        ${meal.tip ? `<div class="meal-tip">💡 ${meal.tip}</div>` : ''}
                    </div>
                `}).join('')}
            </div>
        `;
        content.innerHTML = dayHtml;
    }

    dayBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            dayBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadDay(btn.getAttribute('data-day'));
        });
    });

    loadDay(currentDay);
}

// === Brain Diet ===
function renderBrainDiet() {
    const container = document.getElementById('page-brain-diet');
    
    let html = `
        <div class="page-header">
            <h2>Brain Diet & Nootropics</h2>
            <p>Optimize your cognitive function, focus, and long-term brain health.</p>
        </div>

        <div class="brain-score-card">
            <div class="brain-score-value">${brainDiet.score}</div>
            <div class="brain-score-label">Cognitive Nutrition Score</div>
            <div class="brain-score-bar">
                <div class="brain-score-fill" style="width: ${brainDiet.score}%"></div>
            </div>
        </div>

        <div class="section-grid">
            ${brainDiet.categories.map((cat, i) => `
                <div class="card" style="animation: slide-in-up 0.5s ease backwards; animation-delay: ${i*0.1}s">
                    <div class="card-header">
                        <h3 class="card-title">${cat.name}</h3>
                    </div>
                    ${cat.foods.map(food => `
                        <div style="margin-bottom: 20px; padding-bottom:20px; border-bottom: 1px solid var(--border); ${food === cat.foods[cat.foods.length-1] ? 'border:none; margin:0; padding:0;' : ''}">
                            <div style="font-weight: 700; color: var(--text-bright); font-size: 1.1rem; margin-bottom: 4px;">${food.name}</div>
                            <div class="cognitive-tags">
                                ${food.benefits.map(b => `<span class="cognitive-tag ${b.toLowerCase()}">${b}</span>`).join('')}
                            </div>
                            <p style="font-size:0.85rem; color:var(--text-secondary); margin: 8px 0;">${food.desc}</p>
                            <div class="brain-nutrients">
                                ${food.nutrients.map(n => `<span class="nutrient-tag">${n}</span>`).join('')}
                            </div>
                            <div class="science-note">🔬 ${food.science}</div>
                        </div>
                    `).join('')}
                </div>
            `).join('')}
        </div>
    `;
    container.innerHTML = html;
}

// === Progress ===
function renderProgress() {
    const container = document.getElementById('page-progress');
    
    let html = `
        <div class="page-header">
            <h2>Your Progress</h2>
            <p>Track your journey and celebrate your wins.</p>
        </div>

        <div class="streak-display">
            <div class="streak-flame">🔥</div>
            <div>
                <div class="streak-number">${appState.workoutStreak}</div>
                <div class="streak-text">Day Workout Streak! Keep it burning!</div>
            </div>
        </div>

        <div class="chart-container">
            <h3 class="chart-title">Weight Trends (Last 7 Weigh-ins)</h3>
            <canvas id="weightChart"></canvas>
        </div>

        <h3 style="margin-bottom:16px;">Achievements</h3>
        <div class="achievements-grid">
            <div class="achievement ${appState.achievements.includes('first_workout') ? 'unlocked' : ''}">
                <div class="achievement-icon">🎯</div>
                <div class="achievement-name">First Blood</div>
                <div class="achievement-desc">Completed your first workout</div>
            </div>
            <div class="achievement ${appState.achievements.includes('7_day_streak') ? 'unlocked' : ''}">
                <div class="achievement-icon">🔥</div>
                <div class="achievement-name">On Fire</div>
                <div class="achievement-desc">7-day workout streak</div>
            </div>
            <div class="achievement ${appState.achievements.includes('water_champ') ? 'unlocked' : ''}">
                <div class="achievement-icon">🌊</div>
                <div class="achievement-name">Hydro Homie</div>
                <div class="achievement-desc">Hit water goal 3 days in a row</div>
            </div>
            <div class="achievement">
                <div class="achievement-icon">🥗</div>
                <div class="achievement-name">Diet Master</div>
                <div class="achievement-desc">Logged all meals for a week</div>
            </div>
            <div class="achievement">
                <div class="achievement-icon">🏋️</div>
                <div class="achievement-name">Heavy Lifter</div>
                <div class="achievement-desc">Squat bodyweight</div>
            </div>
        </div>
    `;
    container.innerHTML = html;
}

// Custom simple chart implementation using Canvas API directly
function renderChart() {
    const canvas = document.getElementById('weightChart');
    if(!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set actual canvas size based on CSS size
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width - 48; // padding
    canvas.height = 250;
    
    const data = appState.weightHistory;
    const maxVal = Math.max(...data) + 1;
    const minVal = Math.min(...data) - 1;
    
    const w = canvas.width;
    const h = canvas.height;
    const padding = 30;
    
    ctx.clearRect(0, 0, w, h);
    
    // Draw Grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for(let i=0; i<=4; i++) {
        let y = padding + (h - 2*padding) * (i/4);
        ctx.moveTo(padding, y);
        ctx.lineTo(w - padding, y);
    }
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#8892a8';
    ctx.font = '10px Inter';
    ctx.textAlign = 'right';
    for(let i=0; i<=4; i++) {
        let val = maxVal - (maxVal - minVal) * (i/4);
        let y = padding + (h - 2*padding) * (i/4) + 4;
        ctx.fillText(val.toFixed(1), padding - 5, y);
    }

    // Draw Line
    ctx.strokeStyle = '#00d4aa';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    
    const points = [];
    data.forEach((val, i) => {
        let x = padding + (w - 2*padding) * (i / (data.length - 1));
        let y = padding + (h - 2*padding) * (1 - (val - minVal) / (maxVal - minVal));
        points.push({x,y});
        if(i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw Fill Gradient
    let gradient = ctx.createLinearGradient(0, padding, 0, h - padding);
    gradient.addColorStop(0, 'rgba(0, 212, 170, 0.4)');
    gradient.addColorStop(1, 'rgba(0, 212, 170, 0.0)');
    
    ctx.beginPath();
    ctx.moveTo(points[0].x, h - padding);
    points.forEach(p => ctx.lineTo(p.x, p.y));
    ctx.lineTo(points[points.length-1].x, h - padding);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw Points
    ctx.fillStyle = '#0a0e1a';
    ctx.strokeStyle = '#00d4aa';
    ctx.lineWidth = 2;
    points.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, 2 * Math.PI);
        ctx.fill();
        ctx.stroke();
    });
}

// === BMI Calculator ===
function setupBMICalculator() {
    const container = document.getElementById('page-bmi-calculator');
    
    let html = `
        <div class="page-header">
            <h2>BMI Calculator</h2>
            <p>Calculate your Body Mass Index and get personalized recommendations.</p>
        </div>

        <div class="card bmi-form">
            <div class="unit-toggle" id="bmiUnitToggle">
                <div class="unit-btn active" data-sys="metric">Metric (kg/cm)</div>
                <div class="unit-btn" data-sys="imperial">Imperial (lbs/ft)</div>
            </div>

            <div id="metricInputs">
                <div class="form-group">
                    <label class="form-label">Height (cm)</label>
                    <input type="number" id="heightCm" class="form-input" placeholder="e.g. 175">
                </div>
                <div class="form-group">
                    <label class="form-label">Weight (kg)</label>
                    <input type="number" id="weightKg" class="form-input" placeholder="e.g. 70">
                </div>
            </div>

            <div id="imperialInputs" style="display:none;">
                <div class="form-group" style="display:flex; gap:10px;">
                    <div style="flex:1;">
                        <label class="form-label">Height (ft)</label>
                        <input type="number" id="heightFt" class="form-input" placeholder="e.g. 5">
                    </div>
                    <div style="flex:1;">
                        <label class="form-label">Height (in)</label>
                        <input type="number" id="heightIn" class="form-input" placeholder="e.g. 9">
                    </div>
                </div>
                <div class="form-group">
                    <label class="form-label">Weight (lbs)</label>
                    <input type="number" id="weightLbs" class="form-input" placeholder="e.g. 155">
                </div>
            </div>

            <button class="btn btn-primary btn-block btn-lg" id="calcBmiBtn">Calculate BMI</button>

            <div class="bmi-result" id="bmiResult">
                <div class="bmi-number" id="bmiNumber">--</div>
                <div class="bmi-category" id="bmiCategory">--</div>
                <div class="bmi-range">Normal range: 18.5 - 24.9</div>
                
                <div class="bmi-gauge">
                    <div class="bmi-gauge-marker" id="bmiMarker" style="left: 0%"></div>
                </div>
                <div class="bmi-gauge-labels">
                    <span>Under</span>
                    <span>Normal</span>
                    <span>Over</span>
                    <span>Obese</span>
                </div>
                
                <div class="bmi-recommendation" id="bmiRecommendation">
                    Please enter your details to get a recommendation.
                </div>
            </div>
        </div>
    `;
    container.innerHTML = html;

    let isMetric = true;
    
    // Toggle system
    const toggles = container.querySelectorAll('.unit-btn');
    toggles.forEach(btn => {
        btn.addEventListener('click', () => {
            toggles.forEach(t => t.classList.remove('active'));
            btn.classList.add('active');
            isMetric = btn.getAttribute('data-sys') === 'metric';
            document.getElementById('metricInputs').style.display = isMetric ? 'block' : 'none';
            document.getElementById('imperialInputs').style.display = !isMetric ? 'block' : 'none';
        });
    });

    document.getElementById('calcBmiBtn').addEventListener('click', () => {
        let weight, height;
        if(isMetric) {
            weight = parseFloat(document.getElementById('weightKg').value);
            height = parseFloat(document.getElementById('heightCm').value) / 100; // to meters
        } else {
            weight = parseFloat(document.getElementById('weightLbs').value) * 0.453592; // to kg
            let ft = parseFloat(document.getElementById('heightFt').value) || 0;
            let inc = parseFloat(document.getElementById('heightIn').value) || 0;
            height = ((ft * 12) + inc) * 0.0254; // to meters
        }

        if(!weight || !height || height <= 0 || weight <= 0) {
            showToast('Please enter valid height and weight.', 'warning');
            return;
        }

        const bmi = weight / (height * height);
        displayBmi(bmi);
    });
}

function displayBmi(bmi) {
    const resultDiv = document.getElementById('bmiResult');
    const numberDiv = document.getElementById('bmiNumber');
    const catDiv = document.getElementById('bmiCategory');
    const marker = document.getElementById('bmiMarker');
    const recDiv = document.getElementById('bmiRecommendation');

    resultDiv.classList.add('visible');
    numberDiv.textContent = bmi.toFixed(1);

    let category = "";
    let color = "";
    let percent = 0;
    let rec = "";

    // Calculate position for gauge (roughly 15 to 40)
    percent = ((bmi - 15) / 25) * 100;
    percent = Math.max(0, Math.min(100, percent));
    marker.style.left = `${percent}%`;

    if (bmi < 18.5) {
        category = "Underweight";
        color = "var(--info)";
        rec = "Focus on nutrient-dense foods, healthy fats, and strength training to build healthy mass safely. Check out our Body Diet plan and focus on caloric surplus.";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Normal Weight";
        color = "var(--success)";
        rec = "Great job! You are in a healthy weight range. Continue with a balanced routine of strength, cardio, and a nutrient-rich diet to maintain.";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight";
        color = "var(--accent)";
        rec = "Consider incorporating more HIIT and cardio into your routine. Focus on a slight caloric deficit utilizing our Body Diet meal plans.";
    } else {
        category = "Obese";
        color = "var(--danger)";
        rec = "Focus on sustainable, low-impact activities like walking, cycling, or yoga. Consult with a healthcare provider for a personalized plan.";
    }

    catDiv.textContent = category;
    numberDiv.style.color = color;
    catDiv.style.color = color;
    recDiv.textContent = rec;
    recDiv.style.borderLeftColor = color;
    recDiv.style.color = color;
    recDiv.style.background = color.replace(')', ', 0.1)').replace('rgb', 'rgba'); // Hacky dim color
}


// === Timer System ===
function setupTimerModal() {
    const modal = document.getElementById('timerModal');
    const closeBtn = document.getElementById('closeTimerModal');
    const startBtn = document.getElementById('timerStart');
    const pauseBtn = document.getElementById('timerPause');
    const resetBtn = document.getElementById('timerReset');
    const display = document.getElementById('timerDisplay');
    const label = document.getElementById('timerLabel');
    const restBtns = document.querySelectorAll('.rest-btn');

    let mode = 'stopwatch'; // or 'countdown'

    closeBtn.addEventListener('click', closeTimer);
    
    startBtn.addEventListener('click', () => {
        if(!isTimerRunning) {
            isTimerRunning = true;
            timerInterval = setInterval(tick, 1000);
            startBtn.style.display = 'none';
            pauseBtn.style.display = 'inline-flex';
        }
    });

    pauseBtn.addEventListener('click', () => {
        if(isTimerRunning) {
            isTimerRunning = false;
            clearInterval(timerInterval);
            startBtn.style.display = 'inline-flex';
            pauseBtn.style.display = 'none';
        }
    });

    resetBtn.addEventListener('click', () => {
        isTimerRunning = false;
        clearInterval(timerInterval);
        timerSeconds = 0;
        mode = 'stopwatch';
        label.textContent = "Stopwatch";
        updateDisplay();
        startBtn.style.display = 'inline-flex';
        pauseBtn.style.display = 'none';
    });

    restBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const secs = parseInt(btn.getAttribute('data-seconds'));
            startCountdown(secs);
        });
    });

    function tick() {
        if(mode === 'stopwatch') {
            timerSeconds++;
        } else {
            timerSeconds--;
            if(timerSeconds <= 0) {
                // Done
                clearInterval(timerInterval);
                isTimerRunning = false;
                timerSeconds = 0;
                showToast("Rest time is up! Get back to it!", "success");
                
                // Play sound (simulated by flashing background)
                modal.querySelector('.modal').style.animation = 'pulse-glow 1s 3';
                setTimeout(()=> modal.querySelector('.modal').style.animation='', 3000);
                
                startBtn.style.display = 'inline-flex';
                pauseBtn.style.display = 'none';
            }
        }
        updateDisplay();
    }

    function updateDisplay() {
        const m = Math.floor(timerSeconds / 60).toString().padStart(2, '0');
        const s = (timerSeconds % 60).toString().padStart(2, '0');
        display.textContent = `${m}:${s}`;
    }

    // Attach to global for rest buttons
    window.openTimerModal = (countdownSecs = null) => {
        modal.classList.add('visible');
        pauseBtn.style.display = 'none';
        startBtn.style.display = 'inline-flex';
        
        if(countdownSecs) {
            startCountdown(countdownSecs);
        } else if(timerSeconds === 0) {
            resetBtn.click();
        }
    };

    function startCountdown(secs) {
        clearInterval(timerInterval);
        timerSeconds = secs;
        mode = 'countdown';
        label.textContent = "Rest Time Remaining";
        updateDisplay();
        isTimerRunning = true;
        timerInterval = setInterval(tick, 1000);
        startBtn.style.display = 'none';
        pauseBtn.style.display = 'inline-flex';
    }

    function closeTimer() {
        modal.classList.remove('visible');
        // Timer keeps running in background
    }
}


// === Utilities ===
function saveState() {
    localStorage.setItem('vitalFlowState', JSON.stringify(appState));
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    let icon = 'ℹ️';
    if(type === 'success') icon = '✅';
    if(type === 'warning') icon = '⚠️';

    toast.innerHTML = `<span class="toast-icon">${icon}</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        setTimeout(() => {
            if(container.contains(toast)) container.removeChild(toast);
        }, 400);
    }, 4000);
}
