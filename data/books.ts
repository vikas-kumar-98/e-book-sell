export interface Book {
  id: number;
  title: string;
  description: string;
  coverImage: string;
  price: number;
  category: string;
  tutorialContent: string[];
  importance: string[];
}

export const booksData: Book[] = [
  {
    id: 1,
    title: "The Productivity Protocol",
    description: "A comprehensive guide to mastering your time, energy, and focus. Learn the systems used by top performers to achieve more in less time.",
    coverImage: "https://placehold.co/400x550/6366f1/ffffff?text=Productivity\nProtocol",
    price: 19.99,
    category: "Productivity",
    tutorialContent: [
      "The Pomodoro Technique for focused work sessions.",
      "Time-blocking strategies to design your perfect week.",
      "How to conduct a 'weekly review' for continuous improvement.",
      "Digital decluttering methods for a focused mind.",
    ],
    importance: [
      "Stop feeling overwhelmed and start taking control of your schedule.",
      "Eliminate procrastination by building powerful, lasting habits.",
      "Create more free time for hobbies, family, and rest.",
    ],
  },
  {
    id: 2,
    title: "Mindful Money",
    description: "Transform your relationship with money. This book provides a step-by-step tutorial on budgeting, investing, and building wealth with a calm, mindful approach.",
    coverImage: "https://placehold.co/400x550/10b981/ffffff?text=Mindful\nMoney",
    price: 24.99,
    category: "Finance",
    tutorialContent: [
      "How to create a 'values-based' budget that you'll actually stick to.",
      "An introduction to index fund investing for long-term growth.",
      "Negotiation scripts for your salary and major purchases.",
      "Automating your finances to build wealth effortlessly.",
    ],
    importance: [
      "Achieve financial clarity and reduce money-related anxiety.",
      "Build a solid foundation for long-term financial independence.",
      "Align your spending with what truly matters to you.",
    ],
  },
  {
    id: 3,
    title: "The Creative Spark",
    description: "Unleash your inner creativity. This guide is packed with tutorials and exercises to help you overcome creative blocks and generate groundbreaking ideas.",
    coverImage: "https://placehold.co/400x550/f59e0b/ffffff?text=Creative\nSpark",
    price: 17.99,
    category: "Creativity",
    tutorialContent: [
      "Daily journaling prompts to kickstart your imagination.",
      "The 'Idea Combination' technique for innovative thinking.",
      "How to create a personalized 'Inspiration Library'.",
      "Mind-mapping tutorials for brainstorming complex projects.",
    ],
    importance: [
      "Develop a consistent creative practice in your personal or professional life.",
      "Learn to think outside the box and solve problems more effectively.",
      "Rediscover your passion and bring your unique ideas to life.",
    ],
  },
  {
    id: 4,
    title: "Digital Minimalism",
    description: "A practical tutorial on how to live a more intentional life by curating your digital world. Reclaim your attention from distracting apps and notifications.",
    coverImage: "https://placehold.co/400x550/3b82f6/ffffff?text=Digital\nMinimalism",
    price: 19.99,
    category: "Lifestyle",
    tutorialContent: [
      "A 30-day digital declutter challenge.",
      "Step-by-step guide to configuring your smartphone for focus.",
      "How to replace low-quality digital habits with high-quality leisure.",
      "Strategies for mindful social media consumption.",
    ],
    importance: [
      "Improve your focus and ability to engage in deep work.",
      "Be more present in your offline life with friends and family.",
      "Reduce the anxiety and comparison culture fueled by social media.",
    ],
  },
  {
    id: 5,
    title: "The Habit Architect",
    description: "Learn the science of habit formation. This book provides a clear tutorial on how to build good habits and break bad ones for lasting personal change.",
    coverImage: "https://placehold.co/400x550/ef4444/ffffff?text=Habit\nArchitect",
    price: 21.99,
    category: "Self-Improvement",
    tutorialContent: [
      "The 'Habit Loop' framework: Cue, Craving, Response, Reward.",
      "How to use 'habit stacking' to integrate new behaviors.",
      "The 'Two-Minute Rule' to make starting new habits easier.",
      "Techniques for tracking your progress and staying motivated.",
    ],
    importance: [
      "Understand that small habits compound into remarkable results.",
      "Achieve your goals by focusing on systems, not just outcomes.",
      "Become the person you want to be through intentional, daily actions.",
    ],
  },
  {
    id: 6,
    title: "Confident Communication",
    description: "A tutorial for mastering the art of clear, confident, and persuasive communication in any setting, from the boardroom to your personal relationships.",
    coverImage: "https://placehold.co/400x550/8b5cf6/ffffff?text=Confident\nCommunication",
    price: 22.99,
    category: "Self-Improvement",
    tutorialContent: [
      "The 'Active Listening' framework for deeper conversations.",
      "How to structure a persuasive argument.",
      "Techniques for managing public speaking anxiety.",
      "Giving and receiving feedback constructively.",
    ],
    importance: [
      "Improve your professional relationships and advance your career.",
      "Strengthen your personal connections through better understanding.",
      "Articulate your ideas with clarity and impact.",
    ],
  },
  {
    id: 7,
    title: "The Resilient Mind",
    description: "Develop mental toughness and emotional resilience. This book is a practical tutorial on navigating life's challenges with a strong and positive mindset.",
    coverImage: "https://placehold.co/400x550/22c55e/ffffff?text=Resilient\nMind",
    price: 18.99,
    category: "Self-Improvement",
    tutorialContent: [
        "Cognitive Behavioral Therapy (CBT) techniques for managing negative thoughts.",
        "Mindfulness exercises for staying grounded in the present moment.",
        "How to build a personal 'resilience toolkit' for stressful times.",
        "The importance of gratitude journaling for mental well-being."
    ],
    importance: [
        "Bounce back from setbacks faster and stronger.",
        "Reduce stress and improve your overall mental health.",
        "Develop a growth mindset that embraces challenges."
    ]
  },
  {
    id: 8,
    title: "Eat for Energy",
    description: "A science-backed tutorial on nutrition for optimal energy and focus. Learn what to eat and when to eat it to fuel your body and mind throughout the day.",
    coverImage: "https://placehold.co/400x550/f97316/ffffff?text=Eat+for\nEnergy",
    price: 16.99,
    category: "Lifestyle",
    tutorialContent: [
        "Understanding macronutrients: proteins, fats, and carbs.",
        "Meal prep strategies for a busy week.",
        "The best foods for sustained brainpower and focus.",
        "How to build a healthy, energizing meal from scratch."
    ],
    importance: [
        "Eliminate afternoon energy slumps and brain fog.",
        "Improve your physical health and long-term well-being.",
        "Support your cognitive function with proper nutrition."
    ]
  },
  {
    id: 9,
    title: "The Art of Storytelling",
    description: "Whether you're a writer, marketer, or leader, this tutorial will teach you how to craft compelling narratives that captivate and persuade your audience.",
    coverImage: "https://placehold.co/400x550/0ea5e9/ffffff?text=Art+of\nStorytelling",
    price: 20.99,
    category: "Creativity",
    tutorialContent: [
        "The classic 'Hero's Journey' story structure.",
        "How to create memorable characters and settings.",
        "Techniques for building suspense and emotional impact.",
        "Applying storytelling principles to presentations and marketing."
    ],
    importance: [
        "Make your ideas more memorable and influential.",
        "Connect with people on a deeper, emotional level.",
        "Stand out in a crowded world with powerful narratives."
    ]
  },
  {
    id: 10,
    title: "Learn to Learn",
    description: "The ultimate meta-skill. This tutorial provides a framework for learning any new skill faster and more effectively, from a new language to a musical instrument.",
    coverImage: "https://placehold.co/400x550/d946ef/ffffff?text=Learn\nto+Learn",
    price: 23.99,
    category: "Productivity",
    tutorialContent: [
        "The 'Feynman Technique' for deep understanding.",
        "Spaced repetition and active recall for long-term memory.",
        "How to deconstruct complex skills into manageable parts.",
        "Strategies for effective practice and overcoming plateaus."
    ],
    importance: [
        "Stay competitive and adaptable in a fast-changing world.",
        "Pick up new hobbies and skills more efficiently.",
        "Unlock your brain's full potential for learning and growth."
    ]
  }
];