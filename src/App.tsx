import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  Code, 
  Cpu, 
  Github, 
  Calendar, 
  Clock, 
  Award, 
  CheckCircle, 
  ArrowRight, 
  Plus, 
  Trash2, 
  Play, 
  RotateCcw, 
  Sparkles, 
  AlertCircle, 
  User, 
  Edit3, 
  PenTool, 
  ExternalLink, 
  Flame, 
  Youtube, 
  ListTodo, 
  BookOpenCheck,
  Download,
  Copy,
  ChevronRight,
  Info,
  Layers,
  Palette
} from 'lucide-react';

// Static Data
const NUST_SYLLABUS = {
  Math: [
    { id: 'm1', chapter: 'Trigonometry (Ch 9-14)', priority: 'High', completed: false },
    { id: 'm2', chapter: 'Calculus & Analytical Geometry (Ch 1-4, 2nd Yr)', priority: 'High', completed: false },
    { id: 'm3', chapter: 'Conic Sections', priority: 'High', completed: false },
    { id: 'm4', chapter: 'Sequences & Series (Ch 6)', priority: 'Medium', completed: false },
    { id: 'm5', chapter: 'Permutations, Combinations & Probability (Ch 7)', priority: 'Medium', completed: false },
    { id: 'm6', chapter: 'Matrices & Determinants', priority: 'Medium', completed: false }
  ],
  Physics: [
    { id: 'p1', chapter: 'Vectors & Equilibrium (Ch 2)', priority: 'High', completed: false },
    { id: 'p2', chapter: 'Motion & Force (Ch 3)', priority: 'High', completed: false },
    { id: 'p3', chapter: 'Work & Energy (Ch 4)', priority: 'High', completed: false },
    { id: 'p4', chapter: 'Waves (Ch 8)', priority: 'High', completed: false },
    { id: 'p5', chapter: 'Electromagnetism', priority: 'Medium', completed: false },
    { id: 'p6', chapter: 'Modern Physics', priority: 'Medium', completed: false }
  ],
  English: [
    { id: 'e1', chapter: 'SAT-level Vocabulary', priority: 'High', completed: false },
    { id: 'e2', chapter: 'Subject-Verb Agreement', priority: 'High', completed: false },
    { id: 'e3', chapter: 'Tenses & Sentence Correction', priority: 'High', completed: false },
    { id: 'e4', chapter: 'Reading Comprehension', priority: 'Medium', completed: false }
  ]
};

const RECOMMENDED_LECTURES = [
  { id: 'l1', title: 'Trigonometry Tricks', teacher: 'Hashim Zia (Mathsflix)', subject: 'Math', url: 'https://www.youtube.com/@Mathsflix' },
  { id: 'l2', title: 'Calculus Core Concepts', teacher: 'Hitesh Garg', subject: 'Math', url: 'https://www.youtube.com' },
  { id: 'l3', title: 'Vectors & Force Mechanics', teacher: 'Qasim Noor', subject: 'Physics', url: 'https://www.youtube.com' },
  { id: 'l4', title: 'Wave Motion Concepts', teacher: 'Prashant Kirad', subject: 'Physics', url: 'https://www.youtube.com' }
];

const MOCK_TESTS = {
  Math: [
    {
      id: 'q_m1',
      question: 'If sin(θ) = 3/5 and θ is in Quadrant II, what is the value of cos(θ)?',
      options: ['-4/5', '4/5', '-3/4', '3/4'],
      correct: 0,
      explanation: 'In Quadrant II, cosine is negative. Using the identity sin²(θ) + cos²(θ) = 1, cos(θ) = -√(1 - (3/5)²) = -4/5.'
    },
    {
      id: 'q_m2',
      question: 'What is the sum of the infinite geometric series: 1 + 1/2 + 1/4 + 1/8 + ... ?',
      options: ['1.5', '2', '3', 'Infinite'],
      correct: 1,
      explanation: 'The first term a = 1, and the common ratio r = 1/2. The sum S = a / (1 - r) = 1 / (1 - 1/2) = 2.'
    },
    {
      id: 'q_m3',
      question: 'What is the number of terms in the algebraic expansion of (x + y)¹⁰?',
      options: ['10', '11', '9', '12'],
      correct: 1,
      explanation: 'The number of terms in the expansion of (a + b)^n is always n + 1. Hence, 10 + 1 = 11.'
    }
  ],
  Physics: [
    {
      id: 'q_p1',
      question: 'A force of 10 N acts at an angle of 60° to the horizontal. What is its horizontal component?',
      options: ['5 N', '8.66 N', '10 N', '0 N'],
      correct: 0,
      explanation: 'The horizontal component Fx = F * cos(θ) = 10 * cos(60°) = 10 * 0.5 = 5 N.'
    },
    {
      id: 'q_p2',
      question: 'Work done by a force is zero when the angle between Force and Displacement vectors is:',
      options: ['0°', '45°', '90°', '180°'],
      correct: 2,
      explanation: 'Work W = F * d * cos(θ). Since cos(90°) = 0, work is zero when force and displacement are perpendicular.'
    },
    {
      id: 'q_p3',
      question: 'The rate of change of momentum of a body is equivalent to which quantity?',
      options: ['Velocity', 'Acceleration', 'Torque', 'Applied Force'],
      correct: 3,
      explanation: 'According to Newton\'s Second Law of Motion, the rate of change of momentum is directly proportional to the applied force (F = dp/dt).'
    }
  ],
  English: [
    {
      id: 'q_e1',
      question: 'The researcher\'s conclusions were ________; she had no empirical data to defend her assertions.',
      options: ['absolute', 'baseless', 'pristine', 'tenable'],
      correct: 1,
      explanation: 'Since there is "no empirical data," the conclusions are "baseless" (unfounded).'
    },
    {
      id: 'q_e2',
      question: 'Identify the grammatically correct sentence:',
      options: [
        'Either Hamid or his friends is attending.',
        'Either Hamid or his friends are attending.',
        'Either Hamid nor his friends are attending.',
        'Hamid and his friends is attending.'
      ],
      correct: 1,
      explanation: 'With "either... or", the verb agrees with the closer subject. Since "friends" is plural, "are attending" is correct.'
    }
  ]
};

const CODING_CHALLENGES = [
  {
    id: 'cc1',
    title: 'Variables & Basic Logic',
    instruction: 'Create a variable named "nust_score" and set its value to 160. Create another variable "is_admission_secured" which evaluates to True if "nust_score" is greater than or equal to 150, else False.',
    template: 'nust_score = 160\nis_admission_secured = ',
    expectedSnippet: 'is_admission_secured = nust_score >= 150'
  },
  {
    id: 'cc2',
    title: 'Python Loops Practice',
    instruction: 'Write a loop that sums all odd numbers from 1 to 10. Store the final sum in a variable named "total_sum".',
    template: 'total_sum = 0\nfor i in range(1, 11):\n    if i % 2 != 0:\n        total_sum += i',
    expectedSnippet: 'total_sum += i'
  }
];

const ARDUINO_SENSORS = [
  {
    name: 'Ultrasonic Sensor (HC-SR04)',
    pins: 'VCC to 5V, GND to GND, Trig to Pin 9, Echo to Pin 10',
    description: 'Measures distance by emitting high-frequency sound waves. Key for obstacle avoiding robots.',
    code: `// HC-SR04 ultrasonic distance sensor connection code
const int trigPin = 9;
const int echoPin = 10;
long duration;
int distance;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  duration = pulseIn(echoPin, HIGH);
  distance = duration * 0.034 / 2; // Distance in cm
  Serial.print("Distance: ");
  Serial.println(distance);
  delay(100);
}`
  },
  {
    name: 'LDR (Light Dependent Resistor)',
    pins: 'LDR one side to 5V, other side to Analog Pin A0 with a 10k resistor to GND',
    description: 'Detects ambient light intensity. Perfect for smart lighting or solar trackers.',
    code: `// Light Dependent Resistor (LDR) analog read code
const int ldrPin = A0;
int ldrValue = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  ldrValue = analogRead(ldrPin);
  Serial.print("Light Level: ");
  Serial.println(ldrValue);
  delay(500);
}`
  },
  {
    name: 'Servo Motor (SG90)',
    pins: 'Brown to GND, Red to 5V, Orange to Digital Pin 6',
    description: 'Rotates from 0 to 180 degrees. Used for steering in obstacle avoiding robots.',
    code: `#include <Servo.h>
Servo myServo;
int pos = 0;

void setup() {
  myServo.attach(6); // Servo attached to Pin 6
}

void loop() {
  for (pos = 0; pos <= 180; pos += 1) {
    myServo.write(pos);
    delay(15);
  }
  for (pos = 180; pos >= 0; pos -= 1) {
    myServo.write(pos);
    delay(15);
  }
}`
  }
];

export default function App() {
  // Navigation
  const [activeTab, setActiveTab] = useState('mission');

  // Persistence State
  const [syllabus, setSyllabus] = useState(() => {
    const saved = localStorage.getItem('hamid_syllabus');
    return saved ? JSON.parse(saved) : NUST_SYLLABUS;
  });

  const [streak, setStreak] = useState(() => {
    const saved = localStorage.getItem('hamid_streak');
    return saved ? parseInt(saved, 10) : 5;
  });

  const [lastCheckIn, setLastCheckIn] = useState(() => {
    return localStorage.getItem('hamid_last_checkin') || '';
  });

  // Smart Focus Timer
  const [timerMinutes, setTimerMinutes] = useState(25);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [timerMode, setTimerMode] = useState('pomodoro'); // pomodoro, nust, custom
  const [customInputMin, setCustomInputMin] = useState('25');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Reminders & Timetable Alarms
  const [reminders, setReminders] = useState<{ id: string; time: string; text: string; active: boolean }[]>(() => {
    const saved = localStorage.getItem('hamid_reminders');
    return saved ? JSON.parse(saved) : [
      { id: '1', time: '15:00', text: 'Math Mastery (Hitesh Garg/Hashim Zia)', active: true },
      { id: '2', time: '17:30', text: 'Physics Power (Qasim Noor/Kirad)', active: true },
      { id: '3', time: '20:30', text: 'Python Logic Coding Lab', active: true },
      { id: '4', time: '21:30', text: 'Robotics Sensors Simulation', active: true }
    ];
  });
  const [newReminderText, setNewReminderText] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('08:00');

  // Interactive Mock Test
  const [selectedSubject, setSelectedSubject] = useState<'Math' | 'Physics' | 'English'>('Math');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [testResult, setTestResult] = useState<{ [key: string]: boolean }>({});
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  // Python Code Simulator
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0);
  const [challengeCode, setChallengeCode] = useState(CODING_CHALLENGES[0].template);
  const [challengeOutput, setChallengeOutput] = useState('');
  const [challengeSuccess, setChallengeSuccess] = useState<boolean | null>(null);

  // Arduino Circuits Viewer
  const [selectedSensorIdx, setSelectedSensorIdx] = useState(0);

  // Lecture to Mock Test Scheduler (2 Days After completions)
  const [scheduledTests, setScheduledTests] = useState<{ id: string; lectureTitle: string; testDate: string; subject: string }[]>(() => {
    const saved = localStorage.getItem('hamid_scheduled_tests');
    return saved ? JSON.parse(saved) : [];
  });

  // Canvas Hand-Writing Notes
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentColor, setCurrentColor] = useState('#10b981'); // Emerald
  const [brushSize, setBrushSize] = useState(4);
  const [savedSketches, setSavedSketches] = useState<string[]>(() => {
    const saved = localStorage.getItem('hamid_sketches');
    return saved ? JSON.parse(saved) : [];
  });

  // Formula text notebook & Mistake notebook
  const [customNotes, setCustomNotes] = useState<{ id: string; title: string; content: string; type: 'formula' | 'mistake' }[]>(() => {
    const saved = localStorage.getItem('hamid_custom_notes');
    return saved ? JSON.parse(saved) : [
      { id: 'n1', title: 'Trigonometric Product Identity', content: '2 sin(A) cos(B) = sin(A+B) + sin(A-B)', type: 'formula' },
      { id: 'n2', title: 'Dot Product Orthogonality', content: 'Vectors A and B are orthogonal (perpendicular) if A . B = 0', type: 'formula' },
      { id: 'n3', title: 'Wrong MCQ: sin period', content: 'Incorrectly assumed sin(2x) period as 2π. Actually, period of sin(kx) is 2π/|k|, so period of sin(2x) = π.', type: 'mistake' }
    ];
  });
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [newNoteType, setNewNoteType] = useState<'formula' | 'mistake'>('formula');

  // AI Study Buddy chat
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    { sender: 'ai', text: 'Assalamualaikum, Hamid! 👊 I am your AI Study Companion. Ask me any conceptual question about NUST Math/Physics or Python/Arduino programming.' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Time ticker for reminders & alarm checks
  const [currentTimeStr, setCurrentTimeStr] = useState('');

  // Local Storage synchronizers
  useEffect(() => {
    localStorage.setItem('hamid_syllabus', JSON.stringify(syllabus));
  }, [syllabus]);

  useEffect(() => {
    localStorage.setItem('hamid_reminders', JSON.stringify(reminders));
  }, [reminders]);

  useEffect(() => {
    localStorage.setItem('hamid_scheduled_tests', JSON.stringify(scheduledTests));
  }, [scheduledTests]);

  useEffect(() => {
    localStorage.setItem('hamid_sketches', JSON.stringify(savedSketches));
  }, [savedSketches]);

  useEffect(() => {
    localStorage.setItem('hamid_custom_notes', JSON.stringify(customNotes));
  }, [customNotes]);

  // Timetable check alarm
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const timeString = `${hrs}:${mins}`;
      setCurrentTimeStr(timeString);

      // Check if any alarm/reminder is matching the current minute
      reminders.forEach(r => {
        if (r.active && r.time === timeString && now.getSeconds() === 0) {
          triggerAlarmSound();
          alert(`⏰ HAMID'S MISSION REMINDER: ${r.text}`);
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [reminders]);

  const triggerAlarmSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // High pitch A5
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + 1.5);
    } catch (e) {
      console.warn('Audio synthesis failed or is blocked by browser interaction policy:', e);
    }
  };

  // Timer Countdown Logic
  useEffect(() => {
    if (timerActive) {
      timerRef.current = setInterval(() => {
        if (timerSeconds > 0) {
          setTimerSeconds(prev => prev - 1);
        } else if (timerMinutes > 0) {
          setTimerMinutes(prev => prev - 1);
          setTimerSeconds(59);
        } else {
          // Timer finished
          setTimerActive(false);
          triggerTimerCompletionSound();
          alert('🔥 Brilliant Focus Session Completed! Take a brief rest, Boss! 👊');
          if (timerRef.current) clearInterval(timerRef.current);
        }
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [timerActive, timerMinutes, timerSeconds]);

  const triggerTimerCompletionSound = () => {
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();

      osc1.frequency.setValueAtTime(523.25, ctx.currentTime); // C5
      osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.3); // E5
      osc1.frequency.setValueAtTime(783.99, ctx.currentTime + 0.6); // G5
      
      osc1.connect(gain);
      gain.connect(ctx.destination);
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 1.5);
      
      osc1.start();
      osc1.stop(ctx.currentTime + 1.5);
    } catch (e) {
      console.warn(e);
    }
  };

  const toggleTimer = () => {
    setTimerActive(!timerActive);
  };

  const resetTimer = () => {
    setTimerActive(false);
    if (timerMode === 'pomodoro') {
      setTimerMinutes(25);
    } else if (timerMode === 'nust') {
      setTimerMinutes(50);
    } else {
      setTimerMinutes(parseInt(customInputMin, 10) || 25);
    }
    setTimerSeconds(0);
  };

  const setTimerModeValue = (mode: string) => {
    setTimerMode(mode);
    setTimerActive(false);
    setTimerSeconds(0);
    if (mode === 'pomodoro') {
      setTimerMinutes(25);
    } else if (mode === 'nust') {
      setTimerMinutes(50);
    } else {
      setTimerMinutes(parseInt(customInputMin, 10) || 25);
    }
  };

  // Syllabus check handler
  const handleCheckSyllabus = (subject: 'Math' | 'Physics' | 'English', id: string) => {
    setSyllabus((prev: any) => {
      const updatedList = prev[subject].map((item: any) => {
        if (item.id === id) {
          return { ...item, completed: !item.completed };
        }
        return item;
      });
      return { ...prev, [subject]: updatedList };
    });
  };

  // Lecture scheduler handler (registers 2 days later review)
  const handleCompleteLecture = (lecture: typeof RECOMMENDED_LECTURES[0]) => {
    const today = new Date();
    const futureDate = new Date(today);
    futureDate.setDate(today.getDate() + 2);

    const formattedDate = futureDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const newSchedule = {
      id: `st_${Date.now()}`,
      lectureTitle: lecture.title,
      testDate: formattedDate,
      subject: lecture.subject
    };

    setScheduledTests(prev => {
      // Avoid duplicate scheduled tests for same lecture title
      if (prev.some(t => t.lectureTitle === lecture.title)) return prev;
      return [...prev, newSchedule];
    });

    alert(`🎉 Awesome! Marked "${lecture.title}" as complete. A dynamic Mock Test is scheduled on your dashboard for ${formattedDate} (2 Days after lecture completion)!`);
  };

  // Drawing Canvas Logic
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.lineCap = 'round';
        ctx.strokeStyle = currentColor;
        ctx.lineWidth = brushSize;
      }
    }
  }, [currentColor, brushSize, activeTab]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.beginPath(); // Reset path
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get exact canvas coordinate bounds
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.strokeStyle = currentColor;
    ctx.lineWidth = brushSize;
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearCanvas = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
  };

  const saveCanvasSketch = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL();
      setSavedSketches(prev => [dataUrl, ...prev]);
      alert('🎨 Handwritten Note successfully saved into your digital vault!');
    }
  };

  // Quiz submission
  const handleOptionSelect = (idx: number) => {
    setSelectedOption(idx);
  };

  const handleQuizSubmit = () => {
    if (selectedOption === null) return;
    const questions = MOCK_TESTS[selectedSubject];
    const currentQ = questions[currentQuestionIdx];
    const isCorrect = selectedOption === currentQ.correct;

    setTestResult(prev => ({ ...prev, [currentQ.id]: isCorrect }));
    setQuizScore(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
  };

  const handleNextQuizQuestion = () => {
    const questions = MOCK_TESTS[selectedSubject];
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOption(null);
    } else {
      // Finished
      alert(`📊 Mock Test completed! You scored ${quizScore.correct + (testResult[questions[currentQuestionIdx].id] ? 1 : 0)} / ${questions.length}. Practice makes progress! 👊`);
      setCurrentQuestionIdx(0);
      setSelectedOption(null);
    }
  };

  // Code Simulation Runner
  const runCodeTest = () => {
    const challenge = CODING_CHALLENGES[currentChallengeIdx];
    // Simple custom client-side validation logic
    if (currentChallengeIdx === 0) {
      if (challengeCode.includes('nust_score =') && (challengeCode.includes('is_admission_secured = nust_score >= 150') || challengeCode.includes('is_admission_secured = True'))) {
        setChallengeOutput('>>> Running challenge_01.py...\nVariable "nust_score" configured to 160.\nEvaluated "is_admission_secured" dynamically: True.\n\n✅ Congratulations! Score check logic successfully passed.');
        setChallengeSuccess(true);
      } else {
        setChallengeOutput('>>> Running challenge_01.py...\nError: "is_admission_secured" variable must correctly check if "nust_score" is greater than or equal to 150.\n\n❌ Try checking your operator logic (>=).');
        setChallengeSuccess(false);
      }
    } else if (currentChallengeIdx === 1) {
      if (challengeCode.includes('total_sum +=') || challengeCode.includes('total_sum = total_sum +')) {
        setChallengeOutput('>>> Running challenge_02.py...\nLoop range active: 1 to 10.\nOdds detected: 1, 3, 5, 7, 9.\nEvaluated "total_sum": 25.\n\n✅ Excellent logic! Sum logic matched expected output.');
        setChallengeSuccess(true);
      } else {
        setChallengeOutput('>>> Running challenge_02.py...\nError: total_sum variable not updated correctly with odd indices.\n\n❌ Ensure you add current iterator value to total_sum.');
        setChallengeSuccess(false);
      }
    }
  };

  // Add notes/mistakes Notebook
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;
    const newNote = {
      id: `note_${Date.now()}`,
      title: newNoteTitle,
      content: newNoteContent,
      type: newNoteType
    };
    setCustomNotes(prev => [newNote, ...prev]);
    setNewNoteTitle('');
    setNewNoteContent('');
    alert(`📝 Saved into your ${newNoteType === 'formula' ? 'Formula Vault' : 'Mistake Notebook'}!`);
  };

  // Remove Note
  const handleRemoveNote = (id: string) => {
    setCustomNotes(prev => prev.filter(n => n.id !== id));
  };

  // Daily Checkin / Streak handler
  const handleDailyCheckIn = () => {
    const todayStr = new Date().toDateString();
    if (lastCheckIn === todayStr) {
      alert('🌟 Already checked in today, Boss! Maintain this awesome dedication. See you tomorrow! 👊');
      return;
    }
    setStreak(prev => {
      const next = prev + 1;
      localStorage.setItem('hamid_streak', String(next));
      return next;
    });
    setLastCheckIn(todayStr);
    localStorage.setItem('hamid_last_checkin', todayStr);
    triggerAlarmSound();
    alert('🔥 DAILY GOAL UNLOCKED! Hamid’s 70/30 streak boosted by +1! Keep soaring high! 👊');
  };

  // AI Study Buddy endpoint trigger
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setAiLoading(true);

    try {
      const response = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `User query: ${userMsg}. Hamid Ali (ICS Part-1, Future Robotics & AI Developer) is preparing for NUST entry test (NET) Math, Physics, English under 70/30 Rule. Answer clearly, provide formulas, conceptual explanation, or specific coding logic. Use friendly Roman Urdu or English.`,
          systemInstruction: 'You are "Hamid’s Personal AI Study Advisor". Give laser-focused study answers. When asked for trigonometry, calculus, vectors, or Arduino sensors, offer real formulas and structured, inspiring code blocks. Add "Boss 👊" in your tone.'
        })
      });
      const data = await response.json();
      setChatMessages(prev => [...prev, { sender: 'ai', text: data.text || 'Offline helper advice: Focus on solving at least 50 Math MCQs today!' }]);
    } catch (error) {
      console.error(error);
      setChatMessages(prev => [...prev, { sender: 'ai', text: '👋 Assalamualaikum, Hamid! AI Studio is running in offline mode. Standard tip: Focus on trigonometry or review formulas in your Notebook vault! Keep up the grind! 👊' }]);
    } finally {
      setAiLoading(false);
    }
  };

  // Formatted GitHub Markdown Generator
  const generateGithubReadme = () => {
    const mathProg = Math.round((syllabus.Math.filter((m: any) => m.completed).length / syllabus.Math.length) * 100);
    const physProg = Math.round((syllabus.Physics.filter((p: any) => p.completed).length / syllabus.Physics.length) * 100);
    const engProg = Math.round((syllabus.English.filter((e: any) => e.completed).length / syllabus.English.length) * 100);

    return `# 📦 THE MISSION CHEST: NUST + AI + ROBOTICS
Developed & Tracked by **Mr Hamid Ali** (*Robotics & AI Developer*)

[![Hamid's Study Streak](https://img.shields.io/badge/Daily_Streak-${streak}_Days-orange?style=for-the-badge&logo=flame)](https://github.com)
[![My Target](https://img.shields.io/badge/Target-NUST_Admission_160%2B-blue?style=for-the-badge)](https://github.com)

## 🎯 My Current Mission Breakdown (The 70/30 Lifestyle)
* **70% Focus**: NUST NET Prep (Mathematics, Physics, English)
* **30% Focus**: Python, Google AI Studio, and Robotics/IoT

---

## 📈 NET Academic Syllabus Progress
* 📘 **Mathematics Progress**: ${mathProg}% Completed
* ⚛️ **Physics Progress**: ${physProg}% Completed
* 🇬🇧 **English Progress**: ${engProg}% Completed

---

## 📅 My Battle-Tested Timetable
| Time Slot | Activity | Focus Area |
| :--- | :--- | :--- |
| **03:00 PM - 05:30 PM** | **Math Mastery** | Concepts, Hitesh Garg, Hashim Zia (Mathsflix) |
| **05:45 PM - 07:15 PM** | **Physics Power** | Concept Building with Qasim Noor |
| **08:30 PM - 09:30 PM** | **Coding/AI Lab** | Python Logic & Google AI Studio Projects |
| **09:30 PM - 10:00 PM** | **Robotics Lab** | Arduino Circuits and Sensor Simulations |

---

## 🛠️ My Tech Stack Roadmap
1. **Python Coding**: Logic, loops, object-oriented concepts, and project repositories.
2. **AI & Prompt Engineering**: Leveraging Google AI Studio and Gemini models.
3. **Robotics & IoT**: Simulating obstacle-avoiding systems and sensor arrays.

*File automatically generated via Hamid's Goal Tracker App. Built with pride by Hamid Ali.*`;
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('📋 Dynamic GitHub README markdown copied to clipboard! Paste it into your repository README with pride.');
  };

  // Add custom reminders
  const handleAddReminder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReminderText.trim()) return;
    const item = {
      id: `rem_${Date.now()}`,
      time: newReminderTime,
      text: newReminderText,
      active: true
    };
    setReminders(prev => [...prev, item]);
    setNewReminderText('');
    alert('⏰ Custom reminder scheduled successfully!');
  };

  const removeReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  // Syllabus Completion Progress Calculations
  const calculateProgress = (subject: 'Math' | 'Physics' | 'English') => {
    const list = syllabus[subject];
    const completed = list.filter((l: any) => l.completed).length;
    return {
      completed,
      total: list.length,
      pct: list.length ? Math.round((completed / list.length) * 100) : 0
    };
  };

  const mathProg = calculateProgress('Math');
  const physProg = calculateProgress('Physics');
  const engProg = calculateProgress('English');
  const overallProg = Math.round((mathProg.completed + physProg.completed + engProg.completed) / (mathProg.total + physProg.total + engProg.total) * 100);

  return (
    <div className="min-h-screen bg-[#020617] text-[#f8fafc] flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Header Bar */}
      <header className="border-b border-slate-800 bg-slate-900 px-4 py-3 md:px-8 sticky top-0 z-50 backdrop-blur-md bg-opacity-95">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/20">
              <Cpu size={22} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Hamid Students Goal Tracker <span className="text-[10px] bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">Active Chest</span>
              </h1>
              <p className="text-xs text-slate-400">
                Mission: <span className="text-blue-400 font-semibold">NUST Admission + AI & Robotics Mastery</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button 
              id="btn_daily_checkin"
              onClick={handleDailyCheckIn}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg shadow-md transition-all active:scale-95 text-xs cursor-pointer"
            >
              <Flame size={14} className="fill-white animate-bounce" />
              <span>Check-In ({streak} Days)</span>
            </button>
            
            <div className="hidden md:flex items-center gap-6">
              <div className="h-8 w-[1px] bg-slate-700"></div>
              <div className="text-right">
                <p className="text-[9px] uppercase tracking-widest text-slate-500">Rank</p>
                <p className="text-xs font-semibold text-blue-400">Future Innovator</p>
              </div>
              <div className="h-8 w-[1px] bg-slate-700"></div>
              <div className="text-right">
                <p className="text-[9px] uppercase tracking-widest text-slate-500">Developer</p>
                <p className="text-xs font-semibold text-slate-200">Mr. Hamid Ali</p>
              </div>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 lg:p-8 flex flex-col lg:flex-row gap-6">
        
        {/* Sidebar / Section Selection Navigation */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 p-1.5 bg-slate-900/60 rounded-xl border border-slate-800/80 backdrop-blur-sm self-start">
          <button
            id="nav_btn_mission"
            onClick={() => setActiveTab('mission')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'mission' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <Award size={16} />
            <span>Mission Chest</span>
          </button>

          <button
            id="nav_btn_nust"
            onClick={() => setActiveTab('nust')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'nust' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <BookOpen size={16} />
            <span>NUST Syllabus</span>
          </button>

          <button
            id="nav_btn_practice"
            onClick={() => setActiveTab('practice')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'practice' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <BookOpenCheck size={16} />
            <span>Interactive Quiz</span>
          </button>

          <button
            id="nav_btn_code"
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'code' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <Code size={16} />
            <span>70/30 Code Lab</span>
          </button>

          <button
            id="nav_btn_notes"
            onClick={() => setActiveTab('notes')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'notes' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <PenTool size={16} />
            <span>Formula Canvas</span>
          </button>

          <button
            id="nav_btn_github"
            onClick={() => setActiveTab('github')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'github' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <Github size={16} />
            <span>GitHub Portfolio</span>
          </button>

          <button
            id="nav_btn_ai"
            onClick={() => setActiveTab('ai')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs font-bold transition-all shrink-0 cursor-pointer ${activeTab === 'ai' ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-inner' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'}`}
          >
            <Sparkles size={16} className="text-blue-400 animate-pulse" />
            <span>AI Study Buddy</span>
          </button>
        </aside>

        {/* Workspace Display Area */}
        <section className="flex-1 min-w-0">
          
          {/* TAB 1: MISSION CHEST (DASHBOARD) */}
          {activeTab === 'mission' && (
            <div className="space-y-6">
              
              {/* Top Banner Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Visual Overall Circle Loader */}
                <div className="glass-panel p-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
                  <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    Syllabus Mastery
                  </h3>
                  <div className="my-4 flex items-center justify-around gap-4">
                    <div className="relative flex items-center justify-center">
                      <svg className="w-20 h-20 transform -rotate-90">
                        <circle cx="40" cy="40" r="34" className="stroke-slate-800 fill-none" strokeWidth="6" />
                        <circle cx="40" cy="40" r="34" className="stroke-blue-500 fill-none transition-all duration-1000" strokeWidth="6" strokeDasharray={213.6} strokeDashoffset={213.6 - (213.6 * overallProg) / 100} />
                      </svg>
                      <span className="absolute text-sm font-bold font-mono text-blue-400">{overallProg}%</span>
                    </div>
                    <div>
                      <div className="text-xs text-slate-300">
                        Completed: <span className="text-blue-400 font-bold font-mono">
                          {mathProg.completed + physProg.completed + engProg.completed}
                        </span> chapters
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Active Stream: <span className="text-slate-300 font-semibold">Computing / ICS</span>
                      </div>
                    </div>
                  </div>
                  <button id="btn_goto_syllabus" onClick={() => setActiveTab('nust')} className="text-xs text-blue-400 font-bold flex items-center gap-1 hover:underline cursor-pointer">
                    Adjust Syllabus <ChevronRight size={14} />
                  </button>
                </div>

                {/* 70/30 Focus Breakdown */}
                <div className="glass-panel p-4 flex flex-col justify-between">
                  <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                    Hamid's Daily Ratio
                  </h3>
                  <div className="space-y-3 my-3">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-blue-300 font-bold">70% NUST NET Prep</span>
                        <span className="text-blue-400 font-mono">Math & Physics</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500" style={{ width: '70%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-purple-300 font-bold">30% Coding & Robotics</span>
                        <span className="text-purple-400 font-mono">Python & AI</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-purple-500" style={{ width: '30%' }}></div>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 italic">
                    💡 "Computer Science & Intelligence" are excluded from computing. Direct your core energy here.
                  </p>
                </div>

                {/* Active Focus Session Launcher */}
                <div className="glass-panel p-4 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-2 right-4 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                    <span className="text-[8px] font-mono text-red-500 uppercase tracking-wider">LIVE FOCUS</span>
                  </div>
                  <h3 className="text-slate-400 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    Focus Timer
                  </h3>
                  <div className="my-2 text-center">
                    <span id="timer_text" className="text-4xl font-bold timer-font text-white tracking-widest block">
                      {String(timerMinutes).padStart(2, '0')}:{String(timerSeconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold mt-1 inline-block">
                      {timerMode === 'pomodoro' ? 'Math Mastery' : timerMode === 'nust' ? 'Deep Practice' : 'Custom'}
                    </span>
                  </div>
                  <div className="flex justify-center gap-2 mt-1">
                    <button
                      id="btn_timer_toggle"
                      onClick={toggleTimer}
                      className="px-4 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded transition-colors cursor-pointer"
                    >
                      {timerActive ? 'PAUSE' : 'START'}
                    </button>
                    <button
                      id="btn_timer_reset"
                      onClick={resetTimer}
                      className="px-4 py-1 bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-bold rounded transition-colors cursor-pointer"
                    >
                      RESET
                    </button>
                  </div>
                </div>

              </div>

              {/* Scheduled Tests Panel (Unlock 2 Days After) */}
              <div className="glass-panel p-4">
                <h3 className="text-xs font-bold uppercase text-slate-400 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  NUST NET Revision Schedule (2-Day revision buffer)
                </h3>
                {scheduledTests.length === 0 ? (
                  <div className="text-slate-400 text-xs py-3 italic text-center stat-card rounded-lg p-3">
                    No mock tests scheduled yet. Mark any recommended video lecture in the "NUST Syllabus" tab as completed to automatically queue a revision mock test exactly 2 days from completion!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {scheduledTests.map(test => (
                      <div key={test.id} className="stat-card p-3 flex justify-between items-center glow-border-math">
                        <div>
                          <span className="text-[9px] bg-blue-950/55 text-blue-300 px-1.5 py-0.5 rounded font-bold mb-1 inline-block">
                            {test.subject}
                          </span>
                          <h4 className="text-xs font-bold text-slate-100">{test.lectureTitle} Mock Review</h4>
                          <p className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-1">
                            <Clock size={11} /> Target date: {test.testDate}
                          </p>
                        </div>
                        <button
                          id={`btn_run_sch_test_${test.id}`}
                          onClick={() => {
                            setSelectedSubject(test.subject as any);
                            setActiveTab('practice');
                          }}
                          className="px-2.5 py-1.5 rounded bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold transition-all hover:scale-105 cursor-pointer"
                        >
                          Take Test
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Timetable / Roadmap Breakdown */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                
                {/* Timetable */}
                <div className="glass-panel p-4">
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                      <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                      Daily Mission Schedule & Alarms
                    </h3>
                  </div>
                  <div className="space-y-2">
                    {reminders.map(rem => (
                      <div key={rem.id} className="flex justify-between items-center stat-card p-2 rounded-lg border-l-2 border-blue-500">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] font-bold text-blue-400 bg-blue-950/40 px-2 py-0.5 rounded">
                            {rem.time}
                          </span>
                          <span className="text-xs text-slate-200 font-semibold">{rem.text}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <input 
                            id={`chk_rem_active_${rem.id}`}
                            type="checkbox" 
                            checked={rem.active} 
                            onChange={() => {
                              setReminders(prev => prev.map(r => r.id === rem.id ? { ...r, active: !r.active } : r));
                            }}
                            className="h-3.5 w-3.5 accent-blue-500 cursor-pointer"
                          />
                          <button 
                            id={`btn_del_rem_${rem.id}`}
                            onClick={() => removeReminder(rem.id)}
                            className="text-slate-500 hover:text-red-400 transition-colors p-1"
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add Reminder Form */}
                  <form onSubmit={handleAddReminder} className="mt-3 flex flex-col sm:flex-row gap-2">
                    <input
                      id="input_reminder_text"
                      type="text"
                      placeholder="Add custom task (e.g. Trig practice)"
                      value={newReminderText}
                      onChange={(e) => setNewReminderText(e.target.value)}
                      className="flex-1 bg-slate-900/80 border border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <div className="flex gap-2">
                      <input
                        id="input_reminder_time"
                        type="time"
                        value={newReminderTime}
                        onChange={(e) => setNewReminderTime(e.target.value)}
                        className="bg-slate-900/80 border border-slate-800 rounded px-2 py-1.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-blue-500"
                      />
                      <button
                        id="btn_add_reminder"
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-3 py-1.5 rounded text-xs transition-all cursor-pointer"
                      >
                        Add Slot
                      </button>
                    </div>
                  </form>
                </div>

                {/* 3 Months Timeline milestones */}
                <div className="glass-panel p-4">
                  <h3 className="text-xs font-bold uppercase text-slate-400 mb-4 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                    3-Month Milestone Roadmap
                  </h3>
                  <div className="relative border-l border-slate-800 ml-3 pl-5 space-y-4">
                    
                    <div className="relative">
                      <span className="absolute -left-7 top-0.5 h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center text-white font-extrabold text-[10px]">
                        1
                      </span>
                      <h4 className="text-xs font-bold text-white">Month 1: Foundation Building</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Master Python basics (loops, OOP) + Maths Chapters 1-4 (FSc Part 1). Aim for 50 custom MCQs daily.
                      </p>
                    </div>

                    <div className="relative">
                      <span className="absolute -left-7 top-0.5 h-5 w-5 rounded-full bg-purple-600 flex items-center justify-center text-white font-extrabold text-[10px]">
                        2
                      </span>
                      <h4 className="text-xs font-bold text-white">Month 2: Google AI Studio</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Build smart apps using Gemini APIs. Dive deep into Physics Part 1 (mechanics, wave theories).
                      </p>
                    </div>

                    <div className="relative">
                      <span className="absolute -left-7 top-0.5 h-5 w-5 rounded-full bg-indigo-600 flex items-center justify-center text-white font-extrabold text-[10px]">
                        3
                      </span>
                      <h4 className="text-xs font-bold text-white">Month 3: Robotics Simulation</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Simulate smart sensors in Tinkercad with virtual Arduino boards. Take full NUST patterns!
                      </p>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: NUST STUDY GRID & COMPARTMENTS */}
          {activeTab === 'nust' && (
            <div className="space-y-6">
              
              {/* Syllabus checklist panels */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Math */}
                <div className="glass-panel p-4 relative overflow-hidden glow-border-math">
                  <div className="absolute top-0 right-0 h-16 w-16 bg-blue-500/5 rounded-full blur-lg"></div>
                  <div className="flex justify-between items-center mb-2.5">
                    <h3 className="text-xs font-bold uppercase text-blue-400 flex items-center gap-1.5">
                      <BookOpen size={14} /> Math (50% Weight)
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">
                      {mathProg.completed}/{mathProg.total} Done
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                    {syllabus.Math.map((item: any) => (
                      <label 
                        key={item.id} 
                        className={`flex items-start gap-2.5 p-2 rounded-lg border text-[11px] cursor-pointer transition-all ${item.completed ? 'bg-blue-950/10 border-blue-900/20 text-slate-400' : 'bg-slate-900/50 border-slate-800 text-slate-200 hover:border-slate-700'}`}
                      >
                        <input
                          id={`chk_math_${item.id}`}
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => handleCheckSyllabus('Math', item.id)}
                          className="mt-0.5 h-3.5 w-3.5 rounded accent-blue-500 cursor-pointer"
                        />
                        <div className="flex-1">
                          <p className="font-bold">{item.chapter}</p>
                          <span className={`text-[9px] px-1 rounded font-bold ${item.priority === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                            {item.priority} Priority
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Physics */}
                <div className="glass-panel p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-16 w-16 bg-purple-500/5 rounded-full blur-lg"></div>
                  <div className="flex justify-between items-center mb-2.5">
                    <h3 className="text-xs font-bold uppercase text-purple-400 flex items-center gap-1.5">
                      <Cpu size={14} /> Physics (30% Weight)
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">
                      {physProg.completed}/{physProg.total} Done
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                    {syllabus.Physics.map((item: any) => (
                      <label 
                        key={item.id} 
                        className={`flex items-start gap-2.5 p-2 rounded-lg border text-[11px] cursor-pointer transition-all ${item.completed ? 'bg-purple-950/10 border-purple-900/20 text-slate-400' : 'bg-slate-900/50 border-slate-800 text-slate-200 hover:border-slate-700'}`}
                      >
                        <input
                          id={`chk_phys_${item.id}`}
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => handleCheckSyllabus('Physics', item.id)}
                          className="mt-0.5 h-3.5 w-3.5 rounded accent-purple-500 cursor-pointer"
                        />
                        <div className="flex-1">
                          <p className="font-bold">{item.chapter}</p>
                          <span className={`text-[9px] px-1 rounded font-bold ${item.priority === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                            {item.priority} Priority
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* English */}
                <div className="glass-panel p-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 h-16 w-16 bg-pink-500/5 rounded-full blur-lg"></div>
                  <div className="flex justify-between items-center mb-2.5">
                    <h3 className="text-xs font-bold uppercase text-pink-400 flex items-center gap-1.5">
                      <User size={14} /> English (20% Weight)
                    </h3>
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">
                      {engProg.completed}/{engProg.total} Done
                    </span>
                  </div>
                  <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                    {syllabus.English.map((item: any) => (
                      <label 
                        key={item.id} 
                        className={`flex items-start gap-2.5 p-2 rounded-lg border text-[11px] cursor-pointer transition-all ${item.completed ? 'bg-pink-950/10 border-pink-900/20 text-slate-400' : 'bg-slate-900/50 border-slate-800 text-slate-200 hover:border-slate-700'}`}
                      >
                        <input
                          id={`chk_eng_${item.id}`}
                          type="checkbox"
                          checked={item.completed}
                          onChange={() => handleCheckSyllabus('English', item.id)}
                          className="mt-0.5 h-3.5 w-3.5 rounded accent-pink-500 cursor-pointer"
                        />
                        <div className="flex-1">
                          <p className="font-bold">{item.chapter}</p>
                          <span className={`text-[9px] px-1 rounded font-bold ${item.priority === 'High' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'}`}>
                            {item.priority} Priority
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

              </div>

              {/* Recommended Lectures Integrations */}
              <div className="glass-panel p-4 mt-6">
                <h3 className="text-xs font-bold uppercase text-slate-400 mb-3 flex items-center gap-2">
                  <Youtube className="text-red-500" size={16} />
                  Hamid's Curriculum Video Lectures (Mathsflix, Qasim Noor & Prashant Kirad)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {RECOMMENDED_LECTURES.map(lecture => (
                    <div key={lecture.id} className="stat-card p-3 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-semibold text-slate-400">{lecture.teacher}</span>
                          <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold ${lecture.subject === 'Math' ? 'bg-blue-500/10 text-blue-400' : 'bg-purple-500/10 text-purple-400'}`}>
                            {lecture.subject}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-white mt-1">{lecture.title}</h4>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <a
                          id={`link_lec_${lecture.id}`}
                          href={lecture.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 text-center bg-slate-800 hover:bg-slate-700 text-slate-200 py-1 px-2 rounded text-[10px] font-bold transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          Watch <ExternalLink size={10} />
                        </a>
                        <button
                          id={`btn_complete_lec_${lecture.id}`}
                          onClick={() => handleCompleteLecture(lecture)}
                          className="bg-blue-600 hover:bg-blue-700 text-white py-1 px-2.5 rounded text-[10px] font-bold transition-all cursor-pointer"
                        >
                          Mark Done
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: INTERACTIVE PRACTICE (MOCK TESTS) */}
          {activeTab === 'practice' && (
            <div className="glass-panel p-4 space-y-4">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-800">
                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                    <BookOpenCheck className="text-blue-400" size={16} />
                    NUST NET Interactive Mock Engine
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Solve typical NET multiple choice questions with real-time concept explanation. No negative marking!
                  </p>
                </div>
                <div className="flex bg-slate-900 rounded p-1 border border-slate-800">
                  {(['Math', 'Physics', 'English'] as const).map(subj => (
                    <button
                      id={`btn_test_subj_${subj}`}
                      key={subj}
                      onClick={() => {
                        setSelectedSubject(subj);
                        setCurrentQuestionIdx(0);
                        setSelectedOption(null);
                      }}
                      className={`px-2.5 py-1 rounded text-xs font-bold transition-all cursor-pointer ${selectedSubject === subj ? 'bg-blue-600 text-white font-extrabold shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                    >
                      {subj}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quiz Body */}
              {MOCK_TESTS[selectedSubject] && MOCK_TESTS[selectedSubject][currentQuestionIdx] ? (
                <div className="space-y-4">
                  
                  {/* Progress Indicator */}
                  <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                    <span>Question {currentQuestionIdx + 1} of {MOCK_TESTS[selectedSubject].length}</span>
                    <span>Global Score: <span className="text-blue-400 font-bold">{quizScore.correct}/{quizScore.total}</span></span>
                  </div>

                  {/* Question Display */}
                  <div className="bg-slate-900/60 p-4 rounded-lg border border-slate-800/80">
                    <p className="text-xs font-bold text-white tracking-wide leading-relaxed">
                      {MOCK_TESTS[selectedSubject][currentQuestionIdx].question}
                    </p>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {MOCK_TESTS[selectedSubject][currentQuestionIdx].options.map((opt, oIdx) => {
                      const questionId = MOCK_TESTS[selectedSubject][currentQuestionIdx].id;
                      const hasSubmitted = testResult[questionId] !== undefined;
                      const isCorrectAnswer = MOCK_TESTS[selectedSubject][currentQuestionIdx].correct === oIdx;
                      const isSelected = selectedOption === oIdx;

                      let buttonClass = 'bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-900/70 text-slate-200';
                      
                      if (isSelected && !hasSubmitted) {
                        buttonClass = 'bg-blue-600/10 border-blue-500 text-blue-400 font-bold';
                      }

                      if (hasSubmitted) {
                        if (isCorrectAnswer) {
                          buttonClass = 'bg-emerald-500/10 border-emerald-500 text-emerald-400 font-bold';
                        } else if (isSelected) {
                          buttonClass = 'bg-red-500/10 border-red-500 text-red-400 font-bold';
                        } else {
                          buttonClass = 'bg-slate-900/20 border-slate-800 text-slate-500 cursor-not-allowed';
                        }
                      }

                      return (
                        <button
                          id={`btn_opt_${oIdx}`}
                          key={oIdx}
                          onClick={() => !hasSubmitted && handleOptionSelect(oIdx)}
                          disabled={hasSubmitted}
                          className={`p-2.5 rounded border text-[11px] text-left transition-all flex items-center justify-between cursor-pointer ${buttonClass}`}
                        >
                          <span>{opt}</span>
                          <span className="font-mono text-[9px] text-slate-500">[{String.fromCharCode(65 + oIdx)}]</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation panel */}
                  {testResult[MOCK_TESTS[selectedSubject][currentQuestionIdx].id] !== undefined && (
                    <div className="bg-blue-950/20 border border-blue-900/40 p-3 rounded text-[11px] space-y-1">
                      <p className="font-bold text-blue-400 flex items-center gap-1">
                        <Info size={12} /> Conceptual Explanation:
                      </p>
                      <p className="text-slate-300 leading-relaxed">
                        {MOCK_TESTS[selectedSubject][currentQuestionIdx].explanation}
                      </p>
                    </div>
                  )}

                  {/* Submission Control */}
                  <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                    {testResult[MOCK_TESTS[selectedSubject][currentQuestionIdx].id] === undefined ? (
                      <button
                        id="btn_submit_quiz"
                        onClick={handleQuizSubmit}
                        disabled={selectedOption === null}
                        className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-xs transition-all cursor-pointer"
                      >
                        Submit Response
                      </button>
                    ) : (
                      <button
                        id="btn_next_quiz"
                        onClick={handleNextQuizQuestion}
                        className="px-4 py-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs transition-all cursor-pointer flex items-center gap-1"
                      >
                        {currentQuestionIdx < MOCK_TESTS[selectedSubject].length - 1 ? 'Next Question' : 'Complete Series'}
                        <ArrowRight size={12} />
                      </button>
                    )}
                  </div>

                </div>
              ) : null}

            </div>
          )}

          {/* TAB 4: CODE LAB & HARDWARE (PYTHON & ARDUINO) */}
          {activeTab === 'code' && (
            <div className="space-y-6">
              
              {/* Python Simulator */}
              <div className="glass-panel p-4 space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-slate-800">
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                      <Code className="text-blue-400" size={16} />
                      Python Coding Arena (Logic Builder)
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Improve your scripting and dynamic logic. Solve the snippet challenge below.
                    </p>
                  </div>
                  <div className="flex gap-1 bg-slate-900 p-1 rounded">
                    {CODING_CHALLENGES.map((ch, idx) => (
                      <button
                        id={`btn_code_chall_${idx}`}
                        key={ch.id}
                        onClick={() => {
                          setCurrentChallengeIdx(idx);
                          setChallengeCode(ch.template);
                          setChallengeOutput('');
                          setChallengeSuccess(null);
                        }}
                        className={`px-2 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${currentChallengeIdx === idx ? 'bg-blue-600 text-white font-extrabold' : 'text-slate-400 hover:text-slate-200'}`}
                      >
                        Challenge {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
                  <div className="lg:col-span-7 space-y-2">
                    <p className="text-[11px] text-slate-300 bg-slate-900/60 p-2.5 rounded border border-slate-800 leading-relaxed font-semibold">
                      {CODING_CHALLENGES[currentChallengeIdx].instruction}
                    </p>
                    <div className="relative">
                      <textarea
                        id="textarea_challenge_code"
                        value={challengeCode}
                        onChange={(e) => setChallengeCode(e.target.value)}
                        className="w-full h-36 bg-[#050912] border border-slate-800 p-2.5 rounded font-mono text-[11px] text-blue-400 focus:outline-none focus:border-blue-500 leading-relaxed"
                        spellCheck="false"
                      />
                    </div>
                    <button
                      id="btn_run_code"
                      onClick={runCodeTest}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded transition-all cursor-pointer flex items-center gap-1"
                    >
                      <Play size={10} /> Run Code Verifier
                    </button>
                  </div>

                  {/* Terminal Output */}
                  <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950 p-3 rounded border border-slate-800 h-44 lg:h-auto">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono block mb-1">SYSTEM CONSOLE</span>
                      <pre className="font-mono text-[11px] text-slate-300 whitespace-pre-wrap leading-normal">
                        {challengeOutput || 'Write your solution on the left and click "Run Code Verifier" to execute local test cases...'}
                      </pre>
                    </div>
                    {challengeSuccess !== null && (
                      <div className={`mt-2 p-1.5 rounded text-[10px] font-bold text-center ${challengeSuccess ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                        {challengeSuccess ? '🏆 Code Verification Passed!' : '❌ Verification Failed. Please try again!'}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Robotics circuit guide & codes */}
              <div className="glass-panel p-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-800">
                  <div>
                    <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                      <Cpu className="text-blue-400" size={16} />
                      Robotics Lab: Arduino Sensors & Pinouts
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Choose a sensor to view its recommended pins, diagram structure, and boilerplate Arduino C++ logic.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {ARDUINO_SENSORS.map((sensor, idx) => (
                      <button
                        id={`btn_sensor_${idx}`}
                        key={sensor.name}
                        onClick={() => setSelectedSensorIdx(idx)}
                        className={`px-2 py-1 rounded text-[10px] font-bold transition-all cursor-pointer ${selectedSensorIdx === idx ? 'bg-blue-600 text-white font-extrabold' : 'text-slate-400 hover:text-slate-200 bg-slate-900 border border-slate-800'}`}
                      >
                        {sensor.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 mt-3">
                  <div className="lg:col-span-5 space-y-2">
                    <h4 className="text-xs font-bold text-white">{ARDUINO_SENSORS[selectedSensorIdx].name}</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      {ARDUINO_SENSORS[selectedSensorIdx].description}
                    </p>
                    <div className="bg-slate-900/60 p-3 rounded border border-slate-800/80">
                      <span className="text-[9px] text-slate-400 uppercase tracking-widest font-mono font-bold block mb-0.5">RECOMMENDED PINS</span>
                      <p className="text-[11px] text-blue-400 font-mono leading-relaxed">{ARDUINO_SENSORS[selectedSensorIdx].pins}</p>
                    </div>
                  </div>
                  
                  <div className="lg:col-span-7">
                    <div className="bg-slate-950 p-3 rounded border border-slate-800">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">ARDUINO IDE CODE</span>
                        <button
                          id="btn_copy_arduino_code"
                          onClick={() => {
                            copyToClipboard(ARDUINO_SENSORS[selectedSensorIdx].code);
                          }}
                          className="text-slate-400 hover:text-blue-400 p-1 flex items-center gap-1 text-[10px] cursor-pointer"
                        >
                          <Copy size={10} /> Copy
                        </button>
                      </div>
                      <pre className="font-mono text-[10px] text-slate-300 overflow-x-auto max-h-[180px] p-1 leading-relaxed">
                        {ARDUINO_SENSORS[selectedSensorIdx].code}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: FORMULA CANVAS & SKETCHPAD */}
          {activeTab === 'notes' && (
            <div className="space-y-4">
              
              {/* Handwritten notes sketchpad */}
              <div className="glass-panel p-4 space-y-3">
                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                    <PenTool className="text-blue-400" size={16} />
                    Digital Whiteboard (Formulas & Notes Sketchpad)
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Draw complex trigonometry formulas, vectors or electronic diagrams with mouse or touch directly from your mobile.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 bg-slate-900 p-2.5 rounded border border-slate-800">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 font-bold">Color:</span>
                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ffffff'].map(c => (
                      <button
                        id={`btn_color_${c.replace('#', '')}`}
                        key={c}
                        onClick={() => setCurrentColor(c)}
                        style={{ backgroundColor: c }}
                        className={`h-4.5 w-4.5 rounded-full border transition-all cursor-pointer ${currentColor === c ? 'border-white scale-110 shadow-sm' : 'border-transparent'}`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 font-bold">Size:</span>
                    <input
                      id="input_brush_size"
                      type="range"
                      min="1"
                      max="10"
                      value={brushSize}
                      onChange={(e) => setBrushSize(parseInt(e.target.value, 10))}
                      className="w-16 accent-blue-500 cursor-pointer"
                    />
                    <span className="text-[10px] font-mono font-bold text-slate-300">{brushSize}px</span>
                  </div>

                  <div className="flex gap-1.5 ml-auto">
                    <button
                      id="btn_canvas_clear"
                      onClick={clearCanvas}
                      className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[10px] font-bold rounded transition-colors cursor-pointer"
                    >
                      Clear
                    </button>
                    <button
                      id="btn_canvas_save"
                      onClick={saveCanvasSketch}
                      className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded transition-colors cursor-pointer"
                    >
                      Save Sketch
                    </button>
                  </div>
                </div>

                {/* Canvas Box */}
                <div className="border border-slate-800 rounded overflow-hidden bg-[#05080f] flex justify-center">
                  <canvas
                    id="sketch_canvas"
                    ref={canvasRef}
                    width={720}
                    height={220}
                    onMouseDown={startDrawing}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onMouseMove={draw}
                    onTouchStart={startDrawing}
                    onTouchEnd={stopDrawing}
                    onTouchMove={draw}
                    className="max-w-full block bg-[#050811] cursor-crosshair touch-none"
                  />
                </div>

                {/* Saved sketches display */}
                {savedSketches.length > 0 && (
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wide text-slate-400">Saved Drawings & Notes Vault:</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {savedSketches.map((src, idx) => (
                        <div key={idx} className="relative group border border-slate-800 rounded bg-slate-950 p-1.5">
                          <img src={src} alt="Sketch Note" className="w-full h-auto bg-slate-900 rounded" />
                          <button
                            id={`btn_del_sketch_${idx}`}
                            onClick={() => {
                              setSavedSketches(prev => prev.filter((_, sIdx) => sIdx !== idx));
                            }}
                            className="absolute top-1.5 right-1.5 p-1 bg-red-600/90 text-white rounded text-[10px] opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                          >
                            <Trash2 size={10} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Formula and Mistakes textual notebooks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="glass-panel p-4 space-y-3">
                  <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                    <PenTool className="text-blue-400" size={16} />
                    Formula & Mistakes Ledger
                  </h3>

                  <form onSubmit={handleAddNote} className="space-y-2.5 bg-slate-900/60 p-3 rounded border border-slate-800">
                    <div>
                      <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Type of Note</label>
                      <select
                        id="select_note_type"
                        value={newNoteType}
                        onChange={(e: any) => setNewNoteType(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="formula">📘 Trigonometry / Math Formula</option>
                        <option value="mistake">❌ Mistake Notebook (Wrong MCQs)</option>
                      </select>
                    </div>
                    <div>
                      <input
                        id="input_note_title"
                        type="text"
                        placeholder="Title (e.g. Area under the curve)"
                        value={newNoteTitle}
                        onChange={(e) => setNewNoteTitle(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    <div>
                      <textarea
                        id="textarea_note_content"
                        placeholder="Write note formulas or explain what went wrong..."
                        value={newNoteContent}
                        onChange={(e) => setNewNoteContent(e.target.value)}
                        className="w-full h-16 bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                    <button
                      id="btn_save_note"
                      type="submit"
                      className="w-full py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded transition-colors cursor-pointer"
                    >
                      Save Ledger Note
                    </button>
                  </form>
                </div>

                <div className="glass-panel p-4 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-slate-400">My Saved Ledger Notes:</span>
                  <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
                    {customNotes.map(note => (
                      <div key={note.id} className={`p-3 rounded border ${note.type === 'formula' ? 'bg-blue-950/10 border-blue-900/30' : 'bg-red-950/10 border-red-900/30'} flex justify-between gap-2`}>
                        <div>
                          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded uppercase ${note.type === 'formula' ? 'bg-blue-500/10 text-blue-400' : 'bg-red-500/10 text-red-400'}`}>
                            {note.type === 'formula' ? 'Formula' : 'Mistake Notebook'}
                          </span>
                          <h4 className="text-xs font-bold text-slate-200 mt-1">{note.title}</h4>
                          <p className="text-[11px] text-slate-400 font-mono whitespace-pre-wrap mt-0.5">{note.content}</p>
                        </div>
                        <button
                          id={`btn_del_note_${note.id}`}
                          onClick={() => handleRemoveNote(note.id)}
                          className="text-slate-500 hover:text-red-400 self-start p-1 transition-colors"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 6: GITHUB PORTFOLIO BUILDER */}
          {activeTab === 'github' && (
            <div className="glass-panel p-4 space-y-4">
              
              <div>
                <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                  <Github className="text-blue-400" size={16} />
                  Hamid's First GitHub Repository & Portfolio Generator
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Export your active syllabus progress, coding challenge records, and study schedules as a beautifully styled GitHub `README.md` file! Use it to showcase your dedication.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                
                {/* Guide Panel */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="bg-slate-900/60 p-3 rounded border border-slate-800/80 space-y-2">
                    <span className="text-[10px] font-bold text-blue-400 uppercase tracking-widest block">HOW TO SETUP YOUR GITHUB PORTFOLIO</span>
                    <ol className="list-decimal list-inside text-[11px] text-slate-300 space-y-1.5 leading-relaxed">
                      <li>Go to <a href="https://github.com/new" target="_blank" rel="noreferrer" className="text-blue-400 underline hover:text-blue-300">github.com/new</a> and create a public repository named exactly with your username (e.g. <code>hamid-ali</code>) to initialize a profile README.</li>
                      <li>Copy the generated Markdown from the panel on the right.</li>
                      <li>Edit your repository <code>README.md</code>, paste this markdown, and save.</li>
                      <li>Boom! Your study goals and development records are live on your GitHub profile card! 👊</li>
                    </ol>
                  </div>
                  <div className="p-3 rounded bg-slate-900 border border-slate-800 space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wide">Portfolio Certifications Tracker</span>
                    <div className="text-[11px] text-slate-400 space-y-1">
                      <div>📁 Cisco: "Python Essentials"</div>
                      <div>📁 Google: "Generative AI for Beginners"</div>
                      <div>📁 HP LIFE: "Business Communications"</div>
                    </div>
                  </div>
                </div>

                {/* Preview / Code Panel */}
                <div className="lg:col-span-7 flex flex-col justify-between bg-slate-950 p-3 rounded border border-slate-800">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">README.MD PREVIEW</span>
                      <button
                        id="btn_copy_readme"
                        onClick={() => copyToClipboard(generateGithubReadme())}
                        className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold rounded transition-all cursor-pointer flex items-center gap-1"
                      >
                        <Copy size={10} /> Copy Markdown
                      </button>
                    </div>
                    <pre className="font-mono text-[10px] text-slate-300 overflow-x-auto max-h-[220px] p-2 leading-relaxed whitespace-pre-wrap select-all bg-slate-900/40 rounded">
                      {generateGithubReadme()}
                    </pre>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 7: AI STUDY BUDDY (LIVE ASSISTANT) */}
          {activeTab === 'ai' && (
            <div className="glass-panel p-4 flex flex-col h-[420px]">
              
              <div className="pb-2 border-b border-slate-800 mb-3">
                <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-2">
                  <Sparkles size={16} className="text-blue-400 animate-pulse" />
                  Ask Hamid's AI Study Advisor (Gemini Generative Support)
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Type any tricky calculus question, physics formula derivation, or Python syntax query and let Gemini help you master it.
                </p>
              </div>

              {/* Message Log */}
              <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 mb-3">
                {chatMessages.map((msg, idx) => (
                  <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`p-2.5 rounded max-w-[80%] text-[11px] leading-relaxed ${msg.sender === 'user' ? 'bg-blue-600 text-white font-semibold' : 'bg-slate-900 border border-slate-800 text-slate-100'}`}>
                      <p className="font-extrabold text-[9px] mb-0.5 opacity-75">{msg.sender === 'user' ? 'Hamid' : 'AI Advisor 👊'}</p>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  </div>
                ))}
                {aiLoading && (
                  <div className="flex justify-start">
                    <div className="p-2.5 rounded bg-slate-900 border border-slate-800 text-slate-100 text-[11px] animate-pulse">
                      Analyzing study patterns... hang tight, Boss! 👊
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  id="input_chat_text"
                  type="text"
                  placeholder="Ask me anything: e.g. What is the derivative of sec(x)?"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button
                  id="btn_send_chat"
                  type="submit"
                  disabled={aiLoading}
                  className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold px-3 py-1.5 rounded text-xs transition-colors cursor-pointer"
                >
                  Send
                </button>
              </form>

            </div>
          )}

        </section>

      </main>

      {/* Footer / Credit banner */}
      <footer className="border-t border-slate-800/80 bg-[#070b13] py-4 px-4 mt-auto text-center text-[10px] text-slate-500 space-y-0.5">
        <p className="font-bold text-slate-400">
          Hamid Student Goal Tracker App &copy; {new Date().getFullYear()}
        </p>
        <p className="italic text-[9px]">
          Dedicated to elite success. Designed & Built for Hamid Ali by Hamid Ali.
        </p>
        <p className="text-[9px] text-slate-600">
          Made by Mr Hamid Ali robotics AI developer
        </p>
      </footer>

    </div>
  );
}
