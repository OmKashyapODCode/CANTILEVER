/**
 * BlogSpace Seed Script
 * ─────────────────────
 * Creates 1 seed author + 30 blog posts across diverse domains.
 * Run: node seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const User = require('./models/User');
const Post = require('./models/Post');

// ─── Seed Author ──────────────────────────────────────────────────────────────
const SEED_USER = {
  name: 'Alex Morgan',
  email: 'alex@blogspace.dev',
  password: 'Seed@1234',
  bio: 'Polymath writer at BlogSpace. Covers design, technology, science, culture, and more.',
  avatar: 'https://ui-avatars.com/api/?name=Alex+Morgan&background=111827&color=fff&size=128',
};

// ─── 30 Blog Posts ────────────────────────────────────────────────────────────
const POSTS = [
  // ── 1. Design ──
  {
    title: '10 UI Design Principles Every Designer Must Know',
    excerpt:
      'Great UI design is invisible — it guides users effortlessly. These 10 timeless principles separate good design from truly great design.',
    coverImage: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    tags: ['Design', 'UX'],
    readTime: 6,
    content: `
<h2>Why Principles Matter</h2>
<p>Design principles aren't rules — they're guardrails that help designers make consistent, user-centered decisions. Whether you're designing a mobile app, a web dashboard, or a landing page, these principles apply universally.</p>

<h2>1. Clarity Above All</h2>
<p>Every element on your screen should have a clear purpose. If you can't explain why something is there, it shouldn't be. Remove ambiguity from navigation, labels, and CTAs.</p>

<h2>2. Visual Hierarchy</h2>
<p>Use size, color, and weight to guide the user's eye. The most important action should be the most visually prominent. A good hierarchy means users never have to guess what to do next.</p>

<h2>3. Consistency Creates Familiarity</h2>
<p>Consistent use of colors, fonts, spacing, and interactions builds a mental model for the user. Once they learn one part of your UI, the rest feels intuitive.</p>

<h2>4. Feedback for Every Action</h2>
<p>Users should always know what's happening. Button clicks, form submissions, loading states — every interaction deserves a response. Silence breeds anxiety.</p>

<h2>5. The Principle of Least Surprise</h2>
<p>Design should behave the way users expect. Don't reinvent conventions unless you have a very good reason. Familiarity lowers the cognitive load.</p>

<h2>6. Accessibility is Not Optional</h2>
<p>Designing for everyone — including users with disabilities — isn't a checkbox. It's good design. Use sufficient color contrast, keyboard navigation, and proper ARIA labels.</p>

<h2>7. White Space is Productive Space</h2>
<p>Empty space isn't wasted space. It creates breathing room, groups related elements, and makes your UI feel premium rather than cluttered.</p>

<h2>8. Progressive Disclosure</h2>
<p>Don't overwhelm users with information upfront. Show only what's needed at each step. Let users drill deeper when they choose to.</p>

<h2>9. Error Prevention over Error Recovery</h2>
<p>It's better to prevent errors than to display error messages. Confirm destructive actions, validate inputs inline, and disable irrelevant options.</p>

<h2>10. Design for Real Content</h2>
<p>Lorem ipsum is a lie. Design with real data — long names, short descriptions, empty states. Your design needs to survive the real world, not just the perfect mockup.</p>

<h2>Putting It All Together</h2>
<p>These principles don't exist in isolation. The best designers apply them intuitively, balancing trade-offs to create experiences that feel effortless. Start by auditing your current designs against each principle — the gaps you find will be your roadmap.</p>
    `.trim(),
  },

  // ── 2. Technology / AI ──
  {
    title: 'The Rise of AI in Everyday Life: What to Expect Next',
    excerpt:
      'From smart assistants to autonomous vehicles, AI has quietly embedded itself into our daily routines. Here\'s a clear-eyed look at where we are and where we\'re headed.',
    coverImage: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=800&q=80',
    tags: ['Technology', 'Research'],
    readTime: 8,
    content: `
<h2>AI is No Longer Science Fiction</h2>
<p>Five years ago, most people thought of AI as a distant future technology. Today, it recommends what you watch on Netflix, helps your doctor detect cancer in scans, and drafts emails for you. The question is no longer <em>if</em> AI will change the world — it already has.</p>

<h2>The Three Waves of AI Adoption</h2>
<p>Researchers identify three waves: algorithmic AI (rules-based systems), perceptual AI (recognizing patterns in data), and autonomous AI (self-directed decision making). We're firmly in the second wave, with the third beginning to emerge in specific domains.</p>

<h2>Where AI Already Works Quietly</h2>
<ul>
  <li><strong>Healthcare:</strong> AI detects diabetic retinopathy with greater accuracy than ophthalmologists.</li>
  <li><strong>Finance:</strong> Fraud detection systems analyze thousands of transactions per second.</li>
  <li><strong>Education:</strong> Adaptive learning platforms tailor content to each student's pace.</li>
  <li><strong>Agriculture:</strong> Computer vision monitors crop health and optimizes irrigation.</li>
</ul>

<h2>The Challenges We Can't Ignore</h2>
<p>Bias in training data, lack of explainability, and job displacement are real concerns. A hiring algorithm trained on historical data can perpetuate discrimination. An autonomous system can fail in edge cases with catastrophic results. These aren't reasons to halt progress — they're reasons to proceed thoughtfully.</p>

<h2>What's Coming in the Next 5 Years</h2>
<p>Expect AI to move from assistive to agentic. Instead of responding to your prompts, AI will proactively manage tasks: scheduling meetings, filing taxes, negotiating prices. The interface will shift from screens to ambient computing embedded in your environment.</p>

<h2>How to Stay Ahead</h2>
<p>The workers who thrive won't be those who can do what AI does — they'll be those who can do what AI can't: empathize, create meaning, make judgment calls, and navigate ambiguity. Invest in those uniquely human skills.</p>
    `.trim(),
  },

  // ── 3. UX Research ──
  {
    title: 'How to Conduct User Research Like a Pro (Even on a Budget)',
    excerpt:
      'You don\'t need a $50,000 research lab to understand your users. Here are proven, low-cost methods that surface real insights fast.',
    coverImage: 'https://images.unsplash.com/photo-1576153192396-180ec4b50b4a?w=800&q=80',
    tags: ['UX', 'Research', 'Design'],
    readTime: 7,
    content: `
<h2>The Biggest Research Mistake</h2>
<p>Building what you think users want. The second biggest? Running research but ignoring what it tells you. Great user research isn't just about collecting data — it's about building the organizational muscle to act on it.</p>

<h2>Start with the Right Questions</h2>
<p>Before choosing a method, be clear about what you need to learn. Are you exploring unknown problems (discovery research) or validating a specific solution (evaluative research)? The methods differ significantly.</p>

<h2>5 High-Impact, Low-Cost Methods</h2>

<h3>1. Guerrilla Testing</h3>
<p>Go to a coffee shop with a prototype and ask strangers to complete tasks. Unscripted, real reactions. 5 users reveal 85% of usability problems.</p>

<h3>2. Contextual Inquiry</h3>
<p>Watch users in their natural environment — not a lab. See workarounds they've invented. These workarounds are your biggest product opportunities.</p>

<h3>3. Jobs-to-be-Done Interviews</h3>
<p>Ask about the last time they hired a product to do a job. "Walk me through the day you decided to switch tools." Narrative reveals motivation better than direct questions.</p>

<h3>4. Session Recordings</h3>
<p>Tools like Hotjar or FullStory let you watch real users interact with your product. Rage clicks, scroll depth, and drop-off points tell a clear story.</p>

<h3>5. Unmoderated Remote Tests</h3>
<p>Platforms like UserTesting.com let you run tasks with recruited participants overnight. You get video recordings and verbal feedback for $50–$150 per session.</p>

<h2>Synthesizing and Sharing</h2>
<p>Raw data is not insight. Affinity mapping, journey maps, and persona updates turn observations into actionable direction. Always share research findings in a digestible format — nobody reads 40-page reports.</p>
    `.trim(),
  },

  // ── 4. Architecture ──
  {
    title: 'Modern Architecture: Where Form Meets Function in 2024',
    excerpt:
      'The most celebrated buildings of today don\'t just look stunning — they respond to climate, community, and the way we actually live. A tour of the ideas reshaping our built world.',
    coverImage: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80',
    tags: ['Architecture', 'Design'],
    readTime: 5,
    content: `
<h2>Beyond the Glass Box</h2>
<p>For decades, architectural modernism meant steel, glass, and flat planes. Today's most interesting buildings reject that minimalism in favor of something more complex: structures that breathe, grow, and adapt to their environments.</p>

<h2>Biophilic Design</h2>
<p>Biophilic architecture integrates natural elements — living walls, natural light, water features, and organic materials — into built spaces. Research consistently shows that occupants in biophilic environments report lower stress, higher productivity, and greater wellbeing.</p>

<h2>Parametric Design</h2>
<p>Computational tools now allow architects to design with algorithms. Forms that would have been impossible to calculate by hand can be optimized for structural efficiency, solar gain, or acoustic performance. The Guangzhou Opera House and the Beijing National Aquatics Center couldn't exist without parametric design.</p>

<h2>Adaptive Reuse</h2>
<p>The greenest building is often the one you don't have to build. Adaptive reuse — converting warehouses into apartments, churches into restaurants, factories into offices — preserves embodied carbon and maintains community character.</p>

<h2>Net-Zero Buildings</h2>
<p>Buildings consume 40% of global energy. Net-zero architecture generates as much energy as it consumes, through passive design (orientation, insulation, natural ventilation) and active systems (solar panels, geothermal).</p>

<h2>Social Architecture</h2>
<p>Perhaps the most important shift: architecture as a tool for equity. Affordable housing design, community-centered public spaces, and participatory design processes that include the people who will actually live in these spaces.</p>
    `.trim(),
  },

  // ── 5. Web Dev / Node.js ──
  {
    title: 'Building Scalable REST APIs with Node.js and Express',
    excerpt:
      'Learn the patterns, pitfalls, and best practices for designing APIs that can handle millions of requests without breaking a sweat.',
    coverImage: 'https://images.unsplash.com/photo-1555066931-bf19f8fd1085?w=800&q=80',
    tags: ['Technology', 'Frameworks'],
    readTime: 10,
    content: `
<h2>Why API Design Matters</h2>
<p>A poorly designed API is a gift that keeps on taking. Every breaking change costs your consumers time and your team credibility. Getting the foundations right from the start pays compounding dividends.</p>

<h2>Project Structure That Scales</h2>
<pre><code>
src/
  config/        — environment config
  controllers/   — request handlers
  middleware/    — auth, validation, error handling
  models/        — database schemas
  routes/        — route definitions
  services/      — business logic
  utils/         — helpers
</code></pre>
<p>Separating business logic into a <strong>services</strong> layer makes your controllers thin and your logic testable.</p>

<h2>Authentication Best Practices</h2>
<ul>
  <li>Use JWT for stateless auth with short expiry (15 min) + refresh tokens</li>
  <li>Hash passwords with bcrypt (cost factor 12+)</li>
  <li>Never store sensitive data in JWT payload</li>
  <li>Implement rate limiting on auth routes</li>
</ul>

<h2>Error Handling</h2>
<p>Create a centralized error handler. Every route should propagate errors to a single middleware that formats them consistently:</p>
<pre><code>
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});
</code></pre>

<h2>Rate Limiting and Security Headers</h2>
<p>Use <code>express-rate-limit</code> to prevent abuse and <code>helmet</code> to set secure HTTP headers. These two packages add production-grade security in under 5 lines of code.</p>

<h2>Pagination, Filtering, Sorting</h2>
<p>Never return unlimited result sets. Always implement cursor or offset pagination. Support filtering with query params and document your API with tools like Swagger/OpenAPI.</p>

<h2>Monitoring and Logging</h2>
<p>Structured logging with <code>winston</code> or <code>pino</code>, health check endpoints, and distributed tracing are non-negotiable in production. You can't fix what you can't see.</p>
    `.trim(),
  },

  // ── 6. Psychology / Habits ──
  {
    title: 'The Science of Habit Formation: How to Build Habits That Stick',
    excerpt:
      'Neuroscience has cracked the code on how habits form and how to break them. Here\'s what the research actually says — and how to use it.',
    coverImage: 'https://images.unsplash.com/photo-1506126613408-eca0a3a6a7e5?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 7,
    content: `
<h2>The Habit Loop</h2>
<p>Every habit consists of three elements: a <strong>cue</strong> (trigger), a <strong>routine</strong> (behavior), and a <strong>reward</strong> (outcome). Understanding this loop is the first step to intentional change. MIT researcher Ann Graybiel identified the basal ganglia as the habit engine of the brain — it runs routines on autopilot, freeing up the prefrontal cortex for novel decisions.</p>

<h2>The 66-Day Myth</h2>
<p>You've probably heard habits take 21 days to form. That number came from a plastic surgeon's informal observation in the 1960s. A 2010 UCL study found the average is 66 days — but it varied from 18 to 254 days depending on the person and habit complexity.</p>

<h2>Identity-Based Habits</h2>
<p>James Clear's insight: the most effective way to change behavior is to change identity, not outcomes. Instead of "I want to run a marathon," adopt the identity "I am a runner." Behavior flows from who you believe you are.</p>

<h2>Implementation Intentions</h2>
<p>Research by Peter Gollwitzer shows that specifying when, where, and how you'll perform a habit dramatically increases follow-through. "I will meditate for 10 minutes after my morning coffee at the kitchen table" is far more effective than "I will meditate more."</p>

<h2>Habit Stacking</h2>
<p>Attach new habits to existing ones using the formula: <em>"After I [CURRENT HABIT], I will [NEW HABIT]."</em> This leverages the existing neural pathway as a cue, reducing the activation energy needed.</p>

<h2>The Role of Environment</h2>
<p>We are far more influenced by our environment than we believe. Put the fruit bowl on the counter, remove the junk food from the pantry, lay out your workout clothes the night before. Make good behaviors the path of least resistance.</p>
    `.trim(),
  },

  // ── 7. Business / Startup ──
  {
    title: 'How to Build a Startup from Zero: A Brutally Honest Guide',
    excerpt:
      'Starting a company is romanticized and terrifying in equal measure. Here\'s the unglamorous reality — and the specific moves that actually increase your odds.',
    coverImage: 'https://images.unsplash.com/photo-1559136555-9303baea8eae?w=800&q=80',
    tags: ['Theory', 'Interview'],
    readTime: 9,
    content: `
<h2>Most Startups Fail for the Wrong Reason</h2>
<p>CB Insights analyzed 101 startup post-mortems. The #1 reason for failure: no market need (42%). Not poor execution, not bad timing, not running out of money — building something nobody wanted. Solve this first and you've already beaten the odds.</p>

<h2>Start with the Problem, Not the Solution</h2>
<p>Fall in love with a problem, not your solution. Spend 80% of the first 3 months talking to potential customers. Not pitching — listening. You're looking for people who describe a problem the way it keeps them up at night.</p>

<h2>The Minimum Viable Product Trap</h2>
<p>An MVP is not a bad version of your product. It's the fastest, cheapest experiment to validate your riskiest assumption. Sometimes the MVP is a landing page. Sometimes it's a concierge service delivered manually. Ship the smallest thing that teaches you the most.</p>

<h2>Distribution Beats Product</h2>
<p>A great product with poor distribution will fail. A mediocre product with exceptional distribution will succeed. Think about how you'll acquire customers before you build anything. The channel should be as defensible as the product.</p>

<h2>Fundraising Truth</h2>
<p>Investors fund people first, markets second, products third. A compelling founder narrative — why you, why now, why this — matters more than a polished deck. And the best time to raise is when you don't need to.</p>

<h2>Hiring: Your First Employees Define Your Culture</h2>
<p>The first 10 hires set the DNA of the company. Hire for mindset over resume. The best early employees are comfortable with ambiguity, own outcomes rather than tasks, and disagree and commit once decisions are made.</p>
    `.trim(),
  },

  // ── 8. Health ──
  {
    title: 'Mindful Eating: The Science-Backed Way to Transform Your Relationship with Food',
    excerpt:
      'Mindful eating isn\'t a diet — it\'s a practice. And the research shows it may be the most sustainable approach to lasting health.',
    coverImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 6,
    content: `
<h2>Why Diets Don't Work Long-Term</h2>
<p>95% of people who lose weight through dieting regain it within 1–5 years. The problem isn't willpower — it's that restriction triggers psychological and hormonal responses that make overeating more likely. Mindful eating addresses the root: our relationship with food itself.</p>

<h2>What Mindful Eating Actually Is</h2>
<p>Mindful eating applies the principles of mindfulness to the act of eating: paying full attention to the experience, noticing hunger and satiety cues, eating without distraction, and approaching food without judgment.</p>

<h2>The Research</h2>
<p>A 2014 review in Obesity Reviews found that mindfulness-based interventions significantly reduced binge eating, emotional eating, and eating in response to external cues. Participants reported greater satisfaction from smaller amounts of food.</p>

<h2>Hunger vs. Appetite vs. Craving</h2>
<ul>
  <li><strong>Hunger:</strong> Physical need for fuel. Builds gradually. Any food sounds appealing.</li>
  <li><strong>Appetite:</strong> Desire for food based on sight or smell. External trigger.</li>
  <li><strong>Craving:</strong> Specific desire for a particular food, often emotional.</li>
</ul>
<p>Learning to distinguish these three is the foundation of mindful eating.</p>

<h2>Practical Starting Points</h2>
<p>Eat one meal per day without screens. Pause mid-meal to assess hunger on a scale of 1–10. Chew slowly — it takes 20 minutes for satiety signals to reach the brain. Notice the texture, temperature, and flavor of every bite. These small practices compound into lasting change.</p>
    `.trim(),
  },

  // ── 9. Science / Space ──
  {
    title: 'Black Holes: The Universe\'s Most Extreme Objects Explained',
    excerpt:
      'Black holes warp space, freeze time, and might be the key to unifying quantum mechanics with general relativity. Here\'s everything you need to know.',
    coverImage: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 8,
    content: `
<h2>What Is a Black Hole?</h2>
<p>A black hole is a region of spacetime where gravity is so intense that nothing — not even light — can escape. It's not a hole in the traditional sense; it's an extreme concentration of mass compressed to a singularity, surrounded by an invisible boundary called the event horizon.</p>

<h2>Types of Black Holes</h2>
<ul>
  <li><strong>Stellar:</strong> Formed when massive stars collapse. Range from 3–20 solar masses.</li>
  <li><strong>Supermassive:</strong> Found at the center of most galaxies. Sagittarius A* (our galactic center) is 4 million solar masses.</li>
  <li><strong>Primordial:</strong> Theorized to have formed in the early universe. Not yet confirmed.</li>
  <li><strong>Intermediate:</strong> The missing link between stellar and supermassive. Rare and poorly understood.</li>
</ul>

<h2>Hawking Radiation</h2>
<p>Stephen Hawking showed that black holes aren't entirely black. Quantum effects near the event horizon cause pairs of virtual particles to form — one falls in, one escapes — causing the black hole to slowly radiate energy and eventually evaporate. This links quantum mechanics to gravity in a profound way.</p>

<h2>The Information Paradox</h2>
<p>If a black hole evaporates, what happens to the information about everything that fell in? Quantum mechanics says information can't be destroyed. This paradox remains one of the deepest unsolved problems in theoretical physics.</p>

<h2>The First Image</h2>
<p>In 2019, the Event Horizon Telescope captured the first direct image of a black hole — the supermassive M87* in the Virgo constellation, 55 million light-years away. In 2022, they imaged Sagittarius A* in our own galaxy. These images confirmed predictions from Einstein's general relativity with stunning precision.</p>
    `.trim(),
  },

  // ── 10. Education ──
  {
    title: 'The Future of Online Learning: What EdTech Gets Right and Wrong',
    excerpt:
      'MOOCs promised to democratize education. Some of that promise has been fulfilled — but critical problems remain. Here\'s an honest assessment.',
    coverImage: 'https://images.unsplash.com/photo-1501504905252-8e3a21f7d40f?w=800&q=80',
    tags: ['Research', 'Technology'],
    readTime: 7,
    content: `
<h2>The Revolution That Partially Arrived</h2>
<p>When Coursera, edX, and Khan Academy launched, predictions were bold: universities would be disrupted, credentialing would transform, knowledge would be truly free. Some of that happened. Most didn't. Here's why, and what the future looks like.</p>

<h2>What Online Learning Does Well</h2>
<ul>
  <li>Access to world-class instructors regardless of geography</li>
  <li>Self-paced learning that accommodates diverse schedules</li>
  <li>Low-cost or free access to foundational content</li>
  <li>Skill-specific courses that update faster than textbooks</li>
</ul>

<h2>The Completion Rate Problem</h2>
<p>Average MOOC completion rates hover around 5–15%. This isn't primarily a motivation problem — it's a social infrastructure problem. Traditional education provides cohorts, deadlines, and accountability. Online platforms have been slow to replicate this.</p>

<h2>What's Actually Working</h2>
<p>Bootcamps with job placement guarantees, cohort-based courses with live sessions, and employer-partnered credentialing programs show the highest completion and employment outcomes. The common thread: community and accountability.</p>

<h2>AI-Powered Personalization</h2>
<p>The most promising frontier is adaptive learning — AI that adjusts difficulty, pacing, and content based on individual performance. Duolingo's approach to language learning shows what's possible when personalization meets gamification.</p>

<h2>The Credential Question</h2>
<p>Until employers broadly recognize alternative credentials, the university degree holds its premium. But signals are shifting: Google, Apple, IBM, and others have dropped degree requirements for many roles. Demonstrated skills are increasingly competitive with credentials.</p>
    `.trim(),
  },

  // ── 11. Travel ──
  {
    title: 'Hidden Gems: Southeast Asia on $40 a Day (Complete Guide)',
    excerpt:
      'Southeast Asia offers extraordinary experiences at a fraction of Western costs. This is the guide the travel industry doesn\'t want you to read.',
    coverImage: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80',
    tags: ['Interview', 'Theory'],
    readTime: 8,
    content: `
<h2>Why Southeast Asia Remains the Best-Value Region on Earth</h2>
<p>Vietnam, Cambodia, Laos, Thailand, Indonesia, and the Philippines collectively offer everything: ancient temples, pristine beaches, vibrant food cultures, and jaw-dropping landscapes — all at costs that make European travel seem absurd by comparison.</p>

<h2>The $40/Day Breakdown</h2>
<ul>
  <li><strong>Accommodation:</strong> $8–15 for a private room at a guesthouse or budget hotel</li>
  <li><strong>Food:</strong> $8–12 for 3 full meals from local restaurants or street food</li>
  <li><strong>Transport:</strong> $5–10 for local buses, overnight sleepers, or motorbike rentals</li>
  <li><strong>Activities:</strong> $5–10 for entrance fees, guided tours, or day trips</li>
</ul>

<h2>The Most Underrated Destinations</h2>
<p><strong>Kampot, Cambodia</strong> — River town with no plan, perfect for a week of slow travel. <strong>Nusa Penida, Indonesia</strong> — More dramatic than Bali, a fraction of the cost. <strong>Pai, Thailand</strong> — Mountain town beloved by travellers who've escaped the backpacker circuit. <strong>Vang Vieng, Laos</strong> — Limestone karsts and a surprisingly serene side despite its party reputation.</p>

<h2>Getting Between Countries</h2>
<p>The "Banana Pancake Trail" exists for a reason — border crossings are easier than ever. Night buses are cheap and practical. Budget airlines like AirAsia and VietJet connect major hubs for sometimes less than $20.</p>

<h2>What Nobody Tells You</h2>
<p>The best experiences are rarely in the guidebook. Learn 5 words in the local language. Eat where locals eat. Accept every invitation from a local. Get off the main street. The Southeast Asia that will stay with you forever is rarely in an itinerary.</p>
    `.trim(),
  },

  // ── 12. Food ──
  {
    title: 'Mastering the Art of Italian Cuisine: 7 Rules from Nonna\'s Kitchen',
    excerpt:
      'Italian cooking isn\'t complicated — it\'s disciplined. These seven principles will transform how you cook pasta, sauce, and everything in between.',
    coverImage: 'https://images.unsplash.com/photo-1498579397153-8b39a6b2eed2?w=800&q=80',
    tags: ['Research', 'Interview'],
    readTime: 5,
    content: `
<h2>Rule 1: Ingredients First, Always</h2>
<p>Italian cooking is fundamentally ingredient-driven. A simple pasta with great tomatoes and proper olive oil beats a complex dish with mediocre produce every time. Find a good source for olive oil (single-origin, cold-pressed), quality canned tomatoes (San Marzano DOP), and aged Parmigiano-Reggiano — not Parmesan.</p>

<h2>Rule 2: Pasta Water Is Liquid Gold</h2>
<p>Never drain pasta and rinse it. Save at least a cup of pasta water before draining — the starchy water is what emulsifies your sauce into a silky coating that clings to the pasta. Add it gradually. This is the step most home cooks skip and it makes all the difference.</p>

<h2>Rule 3: Al Dente Is Non-Negotiable</h2>
<p>Pasta should have a tiny bite — a thin line of white at the center. It continues cooking in the pan with the sauce, so pull it 2 minutes before the package says. Mushy pasta is an Italian cardinal sin.</p>

<h2>Rule 4: The Soffritto Foundation</h2>
<p>Most Italian dishes begin with a slow-cooked base of onion, celery, and carrot in olive oil. This soffritto is the flavor foundation. Take 15 minutes on medium-low heat — don't rush it, and don't let it brown.</p>

<h2>Rule 5: Season at Every Stage</h2>
<p>Salt the pasta water (it should taste like the sea), season the soffritto, taste the sauce, adjust before serving. Seasoning at the end never catches up to seasoning throughout.</p>

<h2>Rule 6: Cheese and Seafood Never Mix</h2>
<p>Parmigiano on a seafood pasta is considered uncultured in Italy. The savory fish flavors clash with rich aged cheese. Breadcrumbs toasted in olive oil (mollica) are the traditional seafood pasta topping.</p>

<h2>Rule 7: Patience Is a Technique</h2>
<p>A Bolognese cooked for 45 minutes and one cooked for 4 hours are entirely different dishes. Italian cooking rewards patience. Some of the simplest dishes — ribollita, ossobuco, ragù — derive their magic entirely from time.</p>
    `.trim(),
  },

  // ── 13. Finance ──
  {
    title: 'Personal Finance for Your 20s: The 10 Moves That Actually Matter',
    excerpt:
      'Most personal finance advice is either obvious or irrelevant. These are the 10 highest-leverage financial decisions you can make before 30.',
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 7,
    content: `
<h2>Why Your 20s Are the Most Important Financial Decade</h2>
<p>Compound interest is Einstein's "eighth wonder of the world" — and it works exponentially over time. A rupee invested at 25 is worth dramatically more at 65 than a rupee invested at 35. The habits you build now create the financial trajectory of your entire life.</p>

<h2>Move 1: Build a 3-Month Emergency Fund First</h2>
<p>Before investing a single rupee, have 3 months of expenses in a high-yield savings account. This is your financial immune system. Without it, you'll derail every investment plan with unplanned emergencies.</p>

<h2>Move 2: Get Your Employer Match</h2>
<p>If your employer offers a retirement contribution match, contribute at least enough to capture 100% of it. This is a guaranteed 50–100% return on investment. Not taking it is leaving money on the table.</p>

<h2>Move 3: Destroy High-Interest Debt</h2>
<p>No investment reliably returns 18–24%. Credit card debt does the opposite. Pay it off aggressively before investing anywhere else except the employer match.</p>

<h2>Move 4: Automate Everything</h2>
<p>Set up automatic transfers on payday. Pay yourself first. What doesn't hit your checking account doesn't get spent. Automation beats willpower every time.</p>

<h2>Move 5: Invest in Index Funds</h2>
<p>The data is overwhelming: low-cost index funds (Nifty 50, S&P 500) outperform the majority of actively managed funds over 15-year periods. Keep fees below 0.5%. Time in the market beats timing the market.</p>

<h2>Move 6: Learn to Say No to Lifestyle Inflation</h2>
<p>Every raise is an opportunity: bank 50% of any income increase before you adjust lifestyle. The enemy of wealth isn't low income — it's spending that rises perfectly in sync with earnings.</p>

<h2>Bonus: Track Your Net Worth</h2>
<p>What gets measured gets managed. Calculate your net worth monthly: assets (savings, investments, property) minus liabilities (loans, credit card balance). Watching this number grow is the most motivating financial metric you can track.</p>
    `.trim(),
  },

  // ── 14. Psychology / Cognitive Bias ──
  {
    title: 'Cognitive Biases That Are Secretly Controlling Your Decisions',
    excerpt:
      'Your brain takes about 35,000 decisions per day. Most of them are wrong in predictable ways. Understanding these biases is the first step to thinking more clearly.',
    coverImage: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 8,
    content: `
<h2>We Are Not as Rational as We Think</h2>
<p>Daniel Kahneman's Nobel-winning research established that human judgment is systematically flawed in predictable ways. We have two thinking systems: System 1 (fast, automatic, emotional) and System 2 (slow, deliberate, logical). Most decisions happen in System 1 — and it's riddled with biases.</p>

<h2>Confirmation Bias</h2>
<p>We seek, interpret, and remember information that confirms what we already believe. We unconsciously discount evidence that challenges our views. The antidote: actively seek out strong counterarguments and people who disagree with you.</p>

<h2>Availability Heuristic</h2>
<p>We judge probability based on how easily examples come to mind. Plane crashes are memorable; car accidents are routine — so we fear flying more than driving, despite cars being statistically far more dangerous. Ask: "What's the actual base rate?"</p>

<h2>Sunk Cost Fallacy</h2>
<p>We continue investing in failing projects because of what we've already spent — time, money, effort. Rational decision-making ignores sunk costs. The question is never "how much have I invested?" It's "what's the best path forward from here?"</p>

<h2>Dunning-Kruger Effect</h2>
<p>People with limited knowledge in a domain overestimate their competence. Genuine expertise reveals the vastness of what remains unknown — creating paradoxical humility. If you're very confident about a complex topic, that's a signal to slow down.</p>

<h2>Anchoring</h2>
<p>The first number we see becomes a reference point that distorts subsequent judgments. Salaries, prices, and negotiations all exploit anchoring. Counter it by researching market rates independently before any negotiation begins.</p>

<h2>Planning Fallacy</h2>
<p>We consistently underestimate how long tasks take, how much they'll cost, and how many obstacles will arise. The fix: use "reference class forecasting" — look at how long similar projects historically took.</p>
    `.trim(),
  },

  // ── 15. Environment ──
  {
    title: 'Climate Change: 10 Individual Actions That Actually Make a Difference',
    excerpt:
      'Systemic change requires collective and political action. But individual choices do matter — especially the ones companies don\'t advertise. Here\'s what the research says.',
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 6,
    content: `
<h2>The Framing Problem</h2>
<p>The concept of "personal carbon footprint" was popularized by BP's 2004 marketing campaign — a deliberate effort to shift responsibility from corporations to individuals. This doesn't mean individual action is meaningless. It means context matters, and the highest-impact actions aren't what you think.</p>

<h2>High Impact (Verified by Researchers)</h2>
<ul>
  <li><strong>Have one fewer child</strong> — 58 tonnes CO₂e/year (far and away the highest)</li>
  <li><strong>Live car-free</strong> — 2.4 tonnes CO₂e/year</li>
  <li><strong>Avoid one transatlantic flight</strong> — 1.6 tonnes CO₂e/year</li>
  <li><strong>Eat a plant-based diet</strong> — 0.5–1.5 tonnes CO₂e/year</li>
  <li><strong>Switch to renewable electricity</strong> — 1.5 tonnes CO₂e/year</li>
</ul>

<h2>Medium Impact (Worth Doing)</h2>
<ul>
  <li>Buy less and buy secondhand</li>
  <li>Reduce home heating/cooling by 2°C</li>
  <li>Line-dry clothes instead of tumble-drying</li>
  <li>Choose energy-efficient appliances</li>
</ul>

<h2>Low Impact (But Widely Promoted)</h2>
<p>Reusable bags, LED bulbs, and recycling have minimal climate impact but enormous marketing presence. They're worth doing, but they shouldn't crowd out higher-impact behavior changes.</p>

<h2>The Most Important Action</h2>
<p>Vote. Campaign. Divest. Talk about climate change with people who disagree with you. The research is consistent: political engagement at the systems level has orders of magnitude more impact than personal lifestyle changes.</p>
    `.trim(),
  },

  // ── 16. React / Frontend ──
  {
    title: 'React 19 Deep Dive: What\'s New and Why It Matters',
    excerpt:
      'React 19 brings the most significant changes to the library in years. Here\'s a clear, practical breakdown of what\'s changed and how to use it.',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    tags: ['Technology', 'Frameworks'],
    readTime: 9,
    content: `
<h2>The Biggest React Release in Years</h2>
<p>React 19 introduces the Actions API, improved Server Components, native form handling, and a new hooks API that dramatically reduces boilerplate. If you've been using React for a while, some of this will feel like magic — in the best way.</p>

<h2>React Actions</h2>
<p>The new <code>useTransition</code> with async support allows you to handle form submissions without managing loading/error state manually:</p>
<pre><code>
function UpdateProfile() {
  const [error, submitAction, isPending] = useActionState(
    async (prevState, formData) => {
      const result = await updateProfile(formData);
      if (result.error) return result.error;
      redirect('/profile');
    },
    null
  );
  return (
    &lt;form action={submitAction}&gt;
      &lt;input name="name" /&gt;
      &lt;button disabled={isPending}&gt;Update&lt;/button&gt;
      {error && &lt;p&gt;{error}&lt;/p&gt;}
    &lt;/form&gt;
  );
}
</code></pre>

<h2>useOptimistic</h2>
<p>Implement optimistic UI updates with a single hook. The UI updates immediately while the async operation runs, and reverts automatically if it fails. This used to require significant custom state management.</p>

<h2>use() Hook</h2>
<p>The new <code>use()</code> hook reads resources like Promises and Context during rendering — and can be called conditionally, unlike other hooks. It works beautifully with Suspense for data fetching.</p>

<h2>ref as a Prop</h2>
<p>No more <code>forwardRef</code>. In React 19, refs can be passed directly as props. This simplifies component APIs significantly.</p>

<h2>Improved Error Handling</h2>
<p>Error boundaries get a meaningful upgrade: <code>onCaughtError</code>, <code>onUncaughtError</code>, and <code>onRecoverableError</code> root options give you fine-grained control over error reporting.</p>

<h2>Document Metadata</h2>
<p>Native support for <code>&lt;title&gt;</code>, <code>&lt;meta&gt;</code>, and <code>&lt;link&gt;</code> inside components, rendering them to the document head automatically — without react-helmet.</p>
    `.trim(),
  },

  // ── 17. Docker / DevOps ──
  {
    title: 'Docker for Beginners: Containers Explained Without the Jargon',
    excerpt:
      'Docker changed how software gets built and deployed. Here\'s a clear, practical introduction — from "what is a container" to running your first app.',
    coverImage: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&q=80',
    tags: ['Technology', 'Tools'],
    readTime: 8,
    content: `
<h2>The "It Works on My Machine" Problem</h2>
<p>Every developer has uttered these words. Docker solves this by packaging an application with everything it needs to run — runtime, libraries, dependencies, configuration — into a standardized unit called a container. The container runs identically on any machine that has Docker installed.</p>

<h2>Containers vs. Virtual Machines</h2>
<p>Virtual machines virtualize an entire operating system. Containers share the host OS kernel and virtualize at the application layer. This makes containers orders of magnitude more lightweight and fast to start (seconds vs. minutes).</p>

<h2>Core Concepts</h2>
<ul>
  <li><strong>Image:</strong> A read-only template. Like a blueprint or class definition.</li>
  <li><strong>Container:</strong> A running instance of an image. Like an object from a class.</li>
  <li><strong>Dockerfile:</strong> A text file with instructions to build an image.</li>
  <li><strong>Registry:</strong> Where images are stored. Docker Hub is the public default.</li>
</ul>

<h2>Your First Dockerfile</h2>
<pre><code>
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
</code></pre>

<h2>Essential Commands</h2>
<pre><code>
docker build -t my-app .          # Build image
docker run -p 3000:3000 my-app    # Run container
docker ps                          # List running containers
docker stop &lt;id&gt;                  # Stop container
docker compose up                 # Start all services
</code></pre>

<h2>Docker Compose</h2>
<p>Real applications have multiple services — a web server, a database, a cache. Docker Compose lets you define all of them in a <code>docker-compose.yml</code> file and start the entire stack with one command: <code>docker compose up</code>.</p>
    `.trim(),
  },

  // ── 18. Cybersecurity ──
  {
    title: 'Protecting Your Digital Identity in 2024: A Practical Guide',
    excerpt:
      'Data breaches, phishing, and identity theft are at all-time highs. Here\'s exactly what you need to do to protect yourself — without becoming a paranoid hermit.',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    tags: ['Technology', 'Tools'],
    readTime: 6,
    content: `
<h2>Your Digital Identity is Worth Money — To the Wrong People</h2>
<p>A full identity package (name, SSN/PAN, credit card, bank account) sells for $15–$40 on dark web markets. A Netflix account goes for $1–$2. Medical records fetch up to $350 each. You are a target whether you feel like one or not.</p>

<h2>Step 1: Password Manager (Do This Today)</h2>
<p>Use a password manager — Bitwarden (free, open source), 1Password, or Dashlane. Generate a unique, random 20+ character password for every site. The only password you memorize is your master password. This single step eliminates the largest attack vector in consumer security.</p>

<h2>Step 2: Two-Factor Authentication</h2>
<p>Enable 2FA everywhere possible, especially email, banking, and social media. Use an authenticator app (Google Authenticator, Authy) rather than SMS — SIM swapping attacks can intercept text messages.</p>

<h2>Step 3: Email Security</h2>
<p>Your email account is the master key to your digital life — it resets every other password. Use a strong unique password, enable 2FA, and consider a privacy-forward provider like ProtonMail for sensitive communications.</p>

<h2>Step 4: Recognize Phishing</h2>
<p>Hover over links before clicking. Check the actual sender domain (support@amazzon.com is not Amazon). Legitimate companies never ask for passwords via email. When in doubt, navigate directly to the site rather than clicking a link.</p>

<h2>Step 5: Software Updates</h2>
<p>Most successful attacks exploit known vulnerabilities with available patches. Enable automatic updates. This is boring advice that saves people every day.</p>

<h2>Step 6: Device Encryption</h2>
<p>Enable full-disk encryption on your laptop (FileVault on Mac, BitLocker on Windows). If your laptop is stolen, your data is safe. This takes 3 minutes to enable and provides complete protection.</p>
    `.trim(),
  },

  // ── 19. Machine Learning ──
  {
    title: 'Machine Learning for Beginners: Your Complete 2024 Roadmap',
    excerpt:
      'Machine learning is one of the most valuable skills of the next decade. Here\'s a structured, honest roadmap from zero to capable practitioner.',
    coverImage: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    tags: ['Technology', 'Research'],
    readTime: 10,
    content: `
<h2>Is ML Right for You?</h2>
<p>Machine learning is powerful for specific problems: predicting outcomes from historical data, classifying images or text, finding patterns in large datasets. It's often overkill for simple rule-based problems. Start by asking: "Do I have labeled training data? Is the pattern too complex for explicit rules?" If yes to both, ML may be your tool.</p>

<h2>The Prerequisites (Be Honest With Yourself)</h2>
<ul>
  <li>Python programming (comfort with functions, classes, libraries)</li>
  <li>Linear algebra basics (vectors, matrices, dot products)</li>
  <li>Statistics fundamentals (mean, variance, probability, distributions)</li>
  <li>Calculus intuition (derivatives, gradient descent — you don't need to derive them)</li>
</ul>

<h2>Phase 1: Classical ML (Months 1–3)</h2>
<p>Start with scikit-learn and the classical algorithms: Linear Regression, Logistic Regression, Decision Trees, Random Forests, SVMs, K-Means Clustering. Learn the bias-variance tradeoff, cross-validation, and feature engineering. Kaggle beginner competitions are perfect at this stage.</p>

<h2>Phase 2: Deep Learning (Months 4–8)</h2>
<p>PyTorch is the research and production standard. Learn neural network fundamentals, backpropagation, CNNs (images), RNNs/Transformers (sequences/text). Fast.ai's practical courses are exceptional.</p>

<h2>Phase 3: Specialization</h2>
<p>Choose a domain: NLP (Hugging Face, LLMs), Computer Vision (YOLO, Segment Anything), Reinforcement Learning, or Time Series. Go deep rather than wide.</p>

<h2>The Project Portfolio</h2>
<p>No portfolio = no job. Build 3–5 projects that solve real problems, document them on GitHub, and write about them on a blog. A model predicting house prices is forgettable. A model predicting crop failure from satellite images is memorable.</p>
    `.trim(),
  },

  // ── 20. Photography ──
  {
    title: 'Street Photography Masterclass: Capturing Life as It Unfolds',
    excerpt:
      'Street photography is the most honest art form — it requires no studio, no model, no budget. Just eyes, timing, and courage. Here\'s how to get started.',
    coverImage: 'https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=800&q=80',
    tags: ['Design', 'Interview'],
    readTime: 6,
    content: `
<h2>Why Street Photography Matters</h2>
<p>Henri Cartier-Bresson, Vivian Maier, Garry Winogrand — the greatest documentary photographers of the 20th century all worked on the street. Their images are the most honest record of how life was actually lived. Today, your smartphone gives you the same creative access they had.</p>

<h2>Gear: Less Is More</h2>
<p>The best street camera is the one you have with you. A smartphone shoots better street photography than a DSLR left at home because it's small, silent, and non-threatening. If using a dedicated camera, a 35mm or 50mm lens is ideal — close enough to feel intimate, wide enough to include context.</p>

<h2>The Decisive Moment</h2>
<p>Cartier-Bresson's concept of the "decisive moment" — that fraction of a second when all visual elements align perfectly — is the holy grail of street photography. You can't manufacture it, but you can position yourself to receive it. Find interesting backgrounds and wait for subjects to enter the frame.</p>

<h2>Overcoming Fear</h2>
<p>Most beginners freeze before raising the camera. The fears are almost always larger than the reality. Start by photographing from the hip, without looking through the viewfinder. Learn your local laws on public photography. Most people, when they do notice, are flattered rather than angry.</p>

<h2>Compositional Principles</h2>
<ul>
  <li>Look for leading lines that draw the eye</li>
  <li>Use reflections — puddles, windows, mirrors</li>
  <li>Shoot into strong light for silhouettes</li>
  <li>Find frames within frames — doorways, arches, windows</li>
  <li>Watch for graphic shadows</li>
</ul>

<h2>The Edit</h2>
<p>Shoot 100, show 1. The greatest photographers have massive failure rates. The discipline is in the edit: ruthless selection of only your best work, then letting it breathe in black and white — which removes the distraction of color and reveals form, light, and emotion.</p>
    `.trim(),
  },

  // ── 21. Music ──
  {
    title: 'Why Music Moves Us: The Neuroscience of Emotion and Sound',
    excerpt:
      'Music is the only stimulus that activates the entire human brain simultaneously. Here\'s what neuroscience has discovered about why songs make us cry, dance, and remember.',
    coverImage: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=80',
    tags: ['Research', 'Theory'],
    readTime: 7,
    content: `
<h2>The Universal Language</h2>
<p>No human culture in recorded history has existed without music. Infants respond to music before they can speak. People with severe dementia often remember songs long after they can't remember family members' names. Whatever music is, it's deeply wired into what we are.</p>

<h2>What Happens in the Brain</h2>
<p>Music activates the auditory cortex (processing sound), the motor cortex (explaining why we tap our feet), the limbic system (emotion), the hippocampus (memory), and releases dopamine in the nucleus accumbens — the same reward circuit activated by food, sex, and drugs.</p>

<h2>Chills and "Musical Frisson"</h2>
<p>About 65–75% of people experience "chills" or "frisson" in response to music — a physical shiver of emotional intensity. Studies show this correlates with high openness to experience and is accompanied by measurable dopamine release. Music literally gives you a biological reward.</p>

<h2>The Nostalgia Effect</h2>
<p>Music heard during ages 12–25 has disproportionate emotional power throughout life — a phenomenon called "reminiscence bump." This is when identity forms and first experiences occur; music gets permanently linked to those emotionally intense moments.</p>

<h2>Why Minor Chords Feel Sad</h2>
<p>The emotional valence of musical intervals appears to be partly universal, partly cultural. Minor chords are associated with sadness across many cultures, but the effect is learned through exposure, not innate. Western listeners raised on different musical scales perceive emotion differently.</p>

<h2>Therapeutic Applications</h2>
<p>Music therapy is increasingly evidence-based: effective for managing pain, reducing anxiety in medical procedures, improving motor function in Parkinson's, and slowing cognitive decline in Alzheimer's. The mechanism is still not fully understood, which is part of what makes music so fascinating.</p>
    `.trim(),
  },

  // ── 22. Design Thinking ──
  {
    title: 'Design Thinking: The Problem-Solving Framework Used by the World\'s Top Companies',
    excerpt:
      'IDEO and Stanford d.school made design thinking famous. But is it just consultant buzzword soup, or a genuinely powerful tool? Here\'s an honest look.',
    coverImage: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?w=800&q=80',
    tags: ['Design', 'Theory', 'Frameworks'],
    readTime: 7,
    content: `
<h2>What Design Thinking Actually Is</h2>
<p>Design thinking is a human-centered approach to innovation that draws from the designer's toolkit to integrate the needs of people, the possibilities of technology, and the requirements for business success. At its core, it's a structured process for creative problem solving.</p>

<h2>The 5 Stages</h2>

<h3>1. Empathize</h3>
<p>Understand the people you're designing for through observation, interviews, and immersion. Not surveys — actual human contact. You're looking for unmet needs, workarounds, and emotional responses, not just stated preferences.</p>

<h3>2. Define</h3>
<p>Synthesize your observations into a clear problem statement: "How might we [do something] for [user] so that [outcome]?" A well-defined problem often suggests its own solution.</p>

<h3>3. Ideate</h3>
<p>Generate many ideas before evaluating any. Defer judgment. Build on others' ideas. Wild ideas are welcome — they often contain the seed of a workable solution.</p>

<h3>4. Prototype</h3>
<p>Build rough, cheap representations of possible solutions — paper prototypes, cardboard models, role-playing scenarios. The goal is to make ideas tangible enough to test, not to build a finished product.</p>

<h3>5. Test</h3>
<p>Put prototypes in front of real users. Observe without guiding. The goal isn't validation — it's learning. The insights from testing feed back into empathy, defining, ideating, and prototyping.</p>

<h2>When Design Thinking Works</h2>
<p>It's most valuable for complex, poorly defined problems where the solution space is unclear. It struggles with well-defined technical problems and doesn't replace domain expertise or analytical rigor.</p>

<h2>Common Pitfalls</h2>
<p>Rushing the empathy stage, conflating "user-centered" with "user-driven," and treating prototypes as finished products are the most common failure modes. Design thinking is a creative tool, not a guarantee of creative output.</p>
    `.trim(),
  },

  // ── 23. Leadership ──
  {
    title: 'Building High-Performance Teams: What Great Leaders Actually Do',
    excerpt:
      'Managing people is one of the hardest things humans do. Research from Google, Harvard, and 40 years of organizational psychology reveals what actually works.',
    coverImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
    tags: ['Research', 'Interview'],
    readTime: 7,
    content: `
<h2>Project Aristotle: What Google Learned</h2>
<p>Google spent 2 years studying 180 teams to find what made some consistently effective. Their finding upended conventional wisdom: the best predictor of team performance wasn't star talent, optimal skill mix, or manager experience. It was <strong>psychological safety</strong> — the shared belief that the team is safe for interpersonal risk-taking.</p>

<h2>Psychological Safety in Practice</h2>
<p>Amy Edmondson's research shows that psychologically safe teams have higher reported error rates — not because they make more mistakes, but because they're willing to report and discuss them. This learning culture drives continuous improvement impossible in fear-based environments.</p>

<h2>What Great Leaders Do Differently</h2>
<ul>
  <li>They frame work as learning problems, not execution problems</li>
  <li>They model fallibility by acknowledging their own uncertainties</li>
  <li>They respond curiously to failures, not punitively</li>
  <li>They give clear direction but not prescribed method</li>
  <li>They hire for culture addition, not just culture fit</li>
</ul>

<h2>The 1-on-1 as a Leadership Tool</h2>
<p>Weekly 1-on-1s are the highest-leverage management activity. But most managers run them wrong — discussing status updates rather than development, obstacles, and career aspirations. The agenda should be owned by the team member, not the manager.</p>

<h2>Feedback That Actually Works</h2>
<p>Research by Zenger and Folkman: employees want corrective feedback more than managers think, and feel they receive it less often than managers think. The key isn't the feedback itself — it's the trust relationship in which it's delivered. Frequent positive feedback builds the trust account that makes corrective feedback receivable.</p>

<h2>The Manager's Trap</h2>
<p>The skills that got you promoted (individual performance, technical excellence) are often inversely correlated with management success. The best managers gradually move from doing to enabling, from answering to questioning, from directing to developing.</p>
    `.trim(),
  },

  // ── 24. Next.js / Frameworks ──
  {
    title: 'Next.js 14 vs Remix: Which Framework Should You Choose in 2024?',
    excerpt:
      'Both are excellent. But they have meaningfully different philosophies, strengths, and ideal use cases. Here\'s a clear, opinionated comparison.',
    coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80',
    tags: ['Frameworks', 'Technology'],
    readTime: 8,
    content: `
<h2>The Short Answer</h2>
<p>Choose <strong>Next.js</strong> if you need rich static generation, a massive ecosystem, and Vercel's deployment platform. Choose <strong>Remix</strong> if you want web standards adherence, exceptional data loading patterns, and a framework that treats forms as first-class citizens.</p>

<h2>Architecture Philosophy</h2>
<p><strong>Next.js</strong> has evolved into a hybrid rendering powerhouse — App Router enables React Server Components, streaming, partial prerendering, and fine-grained caching. It's opinionated about optimization but flexible about patterns.</p>
<p><strong>Remix</strong> is built on web fundamentals: HTML forms, HTTP caching, and progressive enhancement. It works without JavaScript on the client for core functionality, then enhances with JS for a better experience.</p>

<h2>Data Loading</h2>
<p>Remix's nested routing with loaders is genuinely elegant — each route segment can load its own data in parallel, eliminating waterfall fetches. Next.js's Server Components achieve similar goals but with more boilerplate. Remix wins here for clarity.</p>

<h2>Deployment</h2>
<p>Next.js has first-class Vercel integration, but deploys well on other platforms (AWS Amplify, Railway, Netlify). Remix runs on any Node.js server and has adapters for Cloudflare Workers, Deno, and serverless environments — genuinely more portable.</p>

<h2>Ecosystem and Community</h2>
<p>Next.js wins by a wide margin. The npm ecosystem, tutorials, third-party integrations, and job market demand all favor Next.js significantly. This matters for teams, hiring, and finding help.</p>

<h2>When to Choose Remix</h2>
<ul>
  <li>You care deeply about web standards</li>
  <li>Your app is heavily form-driven (e-commerce, SaaS)</li>
  <li>You want progressive enhancement out of the box</li>
  <li>Your team values understanding over magic</li>
</ul>

<h2>When to Choose Next.js</h2>
<ul>
  <li>You need a large content site with static generation</li>
  <li>Your team already knows Next.js</li>
  <li>You want the largest possible ecosystem</li>
  <li>You're deploying on Vercel</li>
</ul>
    `.trim(),
  },

  // ── 25. Writing / Content ──
  {
    title: 'How to Write Content That Actually Gets Read (And Shared)',
    excerpt:
      'Most online writing is terrible because it confuses activity with value. Here\'s how to write with clarity, structure, and ideas that make readers feel smart.',
    coverImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    tags: ['Design', 'Interview'],
    readTime: 6,
    content: `
<h2>The First Law of Online Writing</h2>
<p>No one owes you their attention. In a world of infinite content, a reader choosing to spend 6 minutes with your article is an act of trust. Respect it by being worth their time from the first sentence.</p>

<h2>Start with the Promise, Not the Preamble</h2>
<p>Delete your first paragraph. Seriously. Most articles bury the actual value under a layer of scene-setting, context, and "in today's world" generalities. Start with the insight, the conflict, or the promise. Then earn the reader's continued attention.</p>

<h2>The Inverted Pyramid</h2>
<p>Journalists know the most important information goes first. If your reader stops reading after the second paragraph, they should still have gotten the main value. This is also good writing discipline — it forces you to know what you're actually saying.</p>

<h2>Specificity Is Credibility</h2>
<p>"Many companies have tried this" vs. "IBM spent $4 billion on this between 2012 and 2018." Specific facts, names, dates, and numbers signal that you've done the work. Vagueness signals that you haven't.</p>

<h2>Write Shorter Sentences Than You Think You Should</h2>
<p>The average sentence in English prose is 20 words. The average in readable online writing is 14 words. Short sentences create momentum. They also make complex ideas more digestible. Read your work aloud — if you run out of breath, the sentence is too long.</p>

<h2>End with an Idea, Not a Summary</h2>
<p>The worst conclusions restate what was just said. The best conclusions leave the reader with a new frame, an open question, or an unexpected implication that lingers long after they close the tab.</p>
    `.trim(),
  },

  // ── 26. Philosophy / Stoicism ──
  {
    title: 'Stoicism for Modern Life: Ancient Wisdom That Actually Works',
    excerpt:
      'Marcus Aurelius ran the Roman Empire and wrote a private journal full of practical wisdom. Epictetus was a slave who became a philosopher. Here\'s what they can teach you.',
    coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
    tags: ['Theory', 'Research'],
    readTime: 7,
    content: `
<h2>Why Stoicism Is Having a Renaissance</h2>
<p>Stoicism isn't a philosophy for enduring suffering — it's a philosophy for rational agency in an uncertain world. Tim Ferriss, Ryan Holiday, and thousands of executives, athletes, and artists have turned to Stoic practice for the same reason: it works.</p>

<h2>The Core Distinction: Control</h2>
<p>The Stoics made one crucial distinction their entire philosophy hinges on: the dichotomy of control. Epictetus: "Some things are in our control and others not. Things in our control are opinion, pursuit, desire, aversion, and in a word, whatever are our own actions. Things not in our control are body, reputation, command, and in a word, whatever are not our own actions."</p>

<h2>Negative Visualization</h2>
<p>The Stoic practice of <em>premeditatio malorum</em> (premeditation of evils) involves deliberately imagining the loss of what you value most — relationships, health, possessions, status. Not to foster anxiety, but to recognize what you take for granted and sharpen appreciation for the present.</p>

<h2>The View from Above</h2>
<p>Marcus Aurelius repeatedly returned to a thought experiment: imagining his life from a cosmic perspective — the vastness of time, the smallness of human concerns, the impermanence of everything. "How many a Fabius, Scipio, Cato, how many before them have been swept by death into oblivion." The practice induces equanimity.</p>

<h2>Amor Fati: Love of Fate</h2>
<p>Not mere acceptance of what happens, but active love of it — including suffering, failure, and loss. Nietzsche borrowed this from the Stoics. The obstacle, as Ryan Holiday argues, is the way. Your greatest setbacks contain the seed of your greatest growth.</p>

<h2>Daily Practice</h2>
<p>Morning reflection: "What is within my control today?" Evening review: "Where did I act with virtue? Where did I let events control me?" This bookending practice is the structural core of Stoic daily life. Start with 5 minutes. It compounds.</p>
    `.trim(),
  },

  // ── 27. Art / Creativity ──
  {
    title: 'The Evolution of Street Art: From Crime to Cultural Institution',
    excerpt:
      'What started on New York subway cars in the 1970s is now in museums, auction houses, and urban renewal projects worldwide. How did graffiti become art?',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    tags: ['Design', 'Research'],
    readTime: 6,
    content: `
<h2>The Origins: New York City, 1971</h2>
<p>The mythology begins with TAKI 183 — a teenager from Washington Heights who tagged his name and street number across the New York subway system. A 1971 New York Times story made him briefly famous. Hundreds of teenagers with spray cans and marker pens followed. By 1975, the MTA estimated 75,000 graffiti tags across the subway system.</p>

<h2>Style Wars</h2>
<p>What evolved from simple tags was a complex visual culture: wildstyle lettering, throw-ups, and full-car murals competed for recognition. Style meant everything. The best writers — SEEN, BLADE, LEE Quinones — achieved fame in a subculture with its own hierarchy, aesthetics, and ethics.</p>

<h2>Basquiat and the Gallery Crossover</h2>
<p>Jean-Michel Basquiat moved graffiti from the streets to the gallery, his neo-expressionist paintings fetching millions. His 1982 Untitled skull sold for $110.5 million in 2017. The line between street art and fine art began to dissolve.</p>

<h2>Banksy and the Era of Global Street Art</h2>
<p>Banksy's stencil-based work transformed the medium: politically charged, technically reproducible, and carefully anonymized. His work in conflict zones — the West Bank barrier, post-war Ukraine — made street art a form of international commentary.</p>

<h2>The Institutionalization Question</h2>
<p>When a Banksy painting shreds itself at Sotheby's and the shredded version sells for more, has the subversive art successfully subverted the art market, or has the art market successfully absorbed the gesture? This tension defines contemporary street art's existential crisis.</p>

<h2>Street Art in Urban Renewal</h2>
<p>From Wynwood Walls (Miami) to Shoreditch (London) to Dharavi Art Room (Mumbai), cities now commission street art for cultural branding and neighborhood revitalization. The countercultural has become official policy — for better and worse.</p>
    `.trim(),
  },

  // ── 28. Fitness ──
  {
    title: 'How to Train Like a Professional Athlete (Even Without a Team)',
    excerpt:
      'Elite athletes don\'t just train harder — they train smarter. The principles behind professional athletic performance are available to everyone. Here\'s how to apply them.',
    coverImage: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80',
    tags: ['Research', 'Interview'],
    readTime: 7,
    content: `
<h2>The Big Lie About Athletic Training</h2>
<p>More is not better. The most common training mistake — made by beginners and enthusiasts alike — is overtraining without adequate recovery. Professional athletes train hard, then recover strategically. The training stimulus is the trigger; recovery is where adaptation happens.</p>

<h2>Periodization: The Foundation of Elite Training</h2>
<p>Professional programs are structured in cycles: macrocycles (seasons), mesocycles (months), and microcycles (weeks). Volume and intensity undulate rather than constantly increasing. This prevents adaptation plateaus and chronic overuse injury.</p>

<h2>The 80/20 Rule</h2>
<p>Research on elite endurance athletes consistently finds they spend ~80% of training time at low intensity and ~20% at high intensity. The common amateur pattern is inverted — most training happens in a "moderate" zone that's too hard for easy recovery, too easy for meaningful adaptation.</p>

<h2>Strength Training: Non-Negotiable for All Sports</h2>
<p>Modern elite athletes in every sport — swimmers, distance runners, tennis players — incorporate strength training. It prevents injury, improves power output, and extends careers. Compound movements: squat, deadlift, hip hinge, push, pull, carry.</p>

<h2>Sleep: The Legal Performance Enhancer</h2>
<p>Roger Federer sleeps 10–12 hours. LeBron James prioritizes 8–10. Sleep is when growth hormone peaks, muscle repair occurs, and motor patterns consolidate. Matthew Walker's research shows a single night of poor sleep reduces maximal strength by 15% and aerobic capacity by 11%.</p>

<h2>Monitoring Recovery</h2>
<p>Track HRV (heart rate variability), sleep quality, and subjective wellness scores daily. Wearables like Whoop, Garmin, and Oura provide these metrics. The goal: train hard when recovered, pull back when not. Listening to your body is a trainable skill.</p>
    `.trim(),
  },

  // ── 29. Interview ──
  {
    title: '10 Lessons I Learned After 15 Failed Job Interviews',
    excerpt:
      'Rejection is information. After 15 failed interviews at companies ranging from startups to FAANG, I identified the patterns. Here\'s what I wished I knew earlier.',
    coverImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    tags: ['Interview', 'Theory'],
    readTime: 6,
    content: `
<h2>Rejection #1-3: I Didn't Know My Own Story</h2>
<p>"Tell me about yourself" is deceptively hard. I had the answer everyone gives — a chronological resume recitation. What interviewers want is a narrative that shows a through-line: why each role prepared you for the next, culminating in why this role specifically makes sense. Script it. Practice it until it sounds unscripted.</p>

<h2>Rejection #4-6: I Answered Questions I Was Asked, Not Questions I Wished I Was Asked</h2>
<p>Mediocre interview answers respond to the literal question. Great answers use the question as a container to deliver a story that showcases your strongest evidence. Learn to bridge: "That's a great question, and it reminds me of a situation where..."</p>

<h2>Rejection #7-9: My Questions Were Terrible</h2>
<p>"What does success look like in this role?" is a good question. "What are the biggest challenges the team is facing?" is better. "I've been following your competitor's approach to X — how does your team think about that?" is excellent. Your questions signal your knowledge, curiosity, and preparation.</p>

<h2>Rejection #10-12: I Didn't Follow Up Properly</h2>
<p>A personalized thank-you email within 24 hours is not optional. It references specific conversation points, reaffirms your enthusiasm, and makes a brief case for your candidacy. In competitive processes, this can be a differentiator.</p>

<h2>Rejection #13-15: I Wasn't Negotiating, I Was Accepting</h2>
<p>The first offer is rarely the best offer. Every salary negotiation I've witnessed, the candidate who countered with specific market data and a concrete number — not a range — received a better outcome. The company's desire to close doesn't diminish because you negotiated professionally.</p>

<h2>What I Finally Got Right</h2>
<p>Research the company deeply enough to have opinions, not just knowledge. Use the STAR method religiously. Quantify everything. And remember: interviewing is a skill, and skills are built through deliberate practice, not passive experience.</p>
    `.trim(),
  },

  // ── 30. Dev Tools ──
  {
    title: 'The Developer Tools That Will 10x Your Productivity in 2024',
    excerpt:
      'After 6 years of professional development, these are the tools I recommend without hesitation — from terminal to IDE to debugging. Some you know, some will surprise you.',
    coverImage: 'https://images.unsplash.com/photo-1461749903694-1ff6ce87ecbe?w=800&q=80',
    tags: ['Tools', 'Technology'],
    readTime: 7,
    content: `
<h2>The Terminal: Where Productivity Lives</h2>
<p>Most developers underinvest in their terminal setup. Small improvements compound into enormous time savings. Start here.</p>
<ul>
  <li><strong>Oh My Zsh + Powerlevel10k:</strong> The best terminal experience available. Git status, conda env, Node version — all visible at a glance.</li>
  <li><strong>fzf:</strong> Fuzzy file finder. Ctrl+R for command history search is life-changing.</li>
  <li><strong>zoxide:</strong> Replaces <code>cd</code>. Jump to any directory you've visited before with 2 keystrokes.</li>
  <li><strong>bat:</strong> <code>cat</code> with syntax highlighting. Install it once, use it forever.</li>
</ul>

<h2>VS Code Extensions (Non-Negotiable)</h2>
<ul>
  <li><strong>GitHub Copilot:</strong> The productivity gains are real and measurable.</li>
  <li><strong>Error Lens:</strong> Inline error highlighting. Removes the need to hover for error messages.</li>
  <li><strong>GitLens:</strong> See who changed any line and why, without leaving your editor.</li>
  <li><strong>Thunder Client:</strong> REST client inside VS Code. Goodbye Postman.</li>
</ul>

<h2>Git Workflow</h2>
<ul>
  <li><strong>Lazygit:</strong> Terminal UI for git. Staging hunks, rebasing, resolving conflicts — all visual, all keyboard-driven.</li>
  <li><strong>Conventional Commits:</strong> A commit message standard that makes git history readable and enables automatic changelog generation.</li>
</ul>

<h2>API Development</h2>
<p><strong>Bruno</strong> is an open-source API client that stores collections as plain text files in your repo — version-controlled, shareable, and Git-friendly. It's what Postman should have been.</p>

<h2>Debugging</h2>
<p>Most developers live in <code>console.log</code> debugging. Learning to use VS Code's debugger — breakpoints, watch expressions, call stack inspection — can cut debugging time by 80%. It's worth 2 hours of learning.</p>

<h2>Productivity Systems</h2>
<p><strong>Raycast</strong> (Mac) or <strong>PowerToys</strong> (Windows) for launcher/workflow automation. <strong>Obsidian</strong> for engineering notes and knowledge management. <strong>Excalidraw</strong> for quick architecture diagrams. These aren't dev tools per se, but they're used by the most productive developers I know.</p>
    `.trim(),
  },
];

// ─── Seed Function ─────────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Create or find the seed user
    let user = await User.findOne({ email: SEED_USER.email });
    if (!user) {
      user = await User.create(SEED_USER);
      console.log(`✅ Seed user created: ${user.name} (${user.email})`);
    } else {
      console.log(`ℹ️  Seed user already exists: ${user.name}`);
    }

    // Remove existing seed posts to avoid duplicates on re-run
    const deleted = await Post.deleteMany({ author: user._id });
    if (deleted.deletedCount > 0) {
      console.log(`🗑️  Removed ${deleted.deletedCount} existing seed posts`);
    }

    // Insert all posts
    const postsToInsert = POSTS.map((p) => ({
      ...p,
      author: user._id,
    }));

    const inserted = await Post.insertMany(postsToInsert);
    console.log(`\n🎉 Successfully seeded ${inserted.length} blog posts!\n`);
    inserted.forEach((p, i) => console.log(`   ${i + 1}. ${p.title}`));

    console.log('\n✅ Seeding complete. You can now start the app.\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
};

seed();
