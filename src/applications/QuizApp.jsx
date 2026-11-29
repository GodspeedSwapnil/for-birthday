import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Sparkles,
  Terminal,
} from 'lucide-react';

const QUESTIONS = [
  {
    id: 'soundcheck',
    system: 'AUDIO SUBSYSTEM / CHECK 01',
    prompt: 'The mic is yours. What does BhoomiOS do?',
    options: [
      {
        result: 'melody',
        text: 'Turns one song into a sold-out tour. Audience: one very lucky person.',
      },
      {
        result: 'curls',
        text: 'Gives the mic a complimentary curl-styling session.',
      },
      {
        result: 'chaos',
        text: 'Changes the playlist, key and life plan before the first chorus.',
      },
      {
        result: 'clumsy',
        text: 'Nails the vocals, then bumps into the mic stand during the bridge.',
      },
    ],
  },
  {
    id: 'curl-protocol',
    system: 'CURL PROTOCOL / CHECK 02',
    prompt: 'CURLS.exe is preparing for the day. What is the boot sequence?',
    options: [
      {
        result: 'curls',
        text: 'VIP access, a seatbelt and their own tiny security detail.',
      },
      {
        result: 'chaos',
        text: 'A quick routine becomes 12 steps and at least three side quests.',
      },
      {
        result: 'melody',
        text: 'A soundtrack starts playing. It is, naturally, performed live.',
      },
      {
        result: 'clumsy',
        text: 'The comb vanishes, reappears tangled, and gravity gets blamed.',
      },
    ],
  },
  {
    id: 'gravity-test',
    system: 'GRAVITY TEST / CHECK 03',
    prompt: 'A perfectly flat floor appears. What happens next?',
    options: [
      {
        result: 'clumsy',
        text: 'A tiny trip, a flawless recovery, and a runway-worthy exit.',
      },
      {
        result: 'chaos',
        text: 'An unrelated object falls, and somehow the whole room gets reorganised.',
      },
      {
        result: 'curls',
        text: 'Curls deploy as radar. Furniture is narrowly avoided.',
      },
      {
        result: 'melody',
        text: 'An apology is sung to the object. It accepts the serenade.',
      },
    ],
  },
  {
    id: 'chaos-management',
    system: 'CHAOS MANAGEMENT / CHECK 04',
    prompt: 'The plan changes at the last minute. Bhoomi.exe:',
    options: [
      {
        result: 'chaos',
        text: 'Updates plan B, replaces plan B, then calls a side quest the main event.',
      },
      {
        result: 'clumsy',
        text: 'Leaves early, trips over a bag, and still arrives exactly on time.',
      },
      {
        result: 'melody',
        text: 'Adds musical cues to the schedule and saves room for an encore.',
      },
      {
        result: 'curls',
        text: 'Checks whether the curls approve of the weather first.',
      },
    ],
  },
  {
    id: 'final-scan',
    system: 'PERSONALITY SCAN / CHECK 05',
    prompt: 'Choose the most accurate Bhoomi.exe background process:',
    options: [
      {
        result: 'chaos',
        text: 'Twenty-seven tabs open. Three are about curls. None are urgent.',
      },
      {
        result: 'melody',
        text: 'Background vocals remain enabled, even during system updates.',
      },
      {
        result: 'curls',
        text: 'Curl subroutine has priority zero. All other apps can wait.',
      },
      {
        result: 'clumsy',
        text: 'Gravity test mode: collisions detected, laughter still enabled.',
      },
    ],
  },
];

const DIAGNOSTICS = {
  chaos: {
    classification: 'CHAOS-CORE / BUILD 23.0',
    headline: 'Chaotic good. Confirmed.',
    description:
      'Your firmware runs on spontaneous plans, side quests and a mysterious amount of confidence. No crash detected; only several new tabs in the brain.',
  },
  melody: {
    classification: 'SINGING-OVERDRIVE / BUILD 23.0',
    headline: 'The sound system is always on.',
    description:
      'Bhoomi can turn a casual hum into a full release and still hit the chorus while the rest of the room is buffering. Background vocals: permanently enabled.',
  },
  curls: {
    classification: 'CURL-BASED-OS / BUILD 23.0',
    headline: 'Curls have administrator privileges.',
    description:
      'All other processes politely wait while the curls arrive, bounce and receive their own fan club. This is not a bug; it is a very glamorous feature.',
  },
  clumsy: {
    classification: 'GRAVITY-NEGOTIATOR / BUILD 23.0',
    headline: 'Gravity is still filing reports.',
    description:
      'Bhoomi’s system responds to every near-collision with a shrug, a laugh and somehow a recovery move. The floor remains undefeated, but only technically.',
  },
};

function calculateDiagnostic(answers) {
  const scores = Object.fromEntries(
    Object.keys(DIAGNOSTICS).map((result) => [result, 0])
  );

  answers.forEach((answer) => {
    if (answer && Object.hasOwn(scores, answer)) {
      scores[answer] += 1;
    }
  });

  const highestScore = Math.max(...Object.values(scores));
  const winner = [...answers]
    .reverse()
    .find((answer) => answer && scores[answer] === highestScore);

  return DIAGNOSTICS[winner || 'chaos'];
}

export default function QuizApp({ onBack }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState(() => Array(QUESTIONS.length).fill(null));
  const [showReport, setShowReport] = useState(false);

  const question = QUESTIONS[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const answeredCount = answers.filter(Boolean).length;
  const progress = showReport
    ? 100
    : ((currentQuestion + 1) / QUESTIONS.length) * 100;
  const diagnostic = useMemo(() => calculateDiagnostic(answers), [answers]);

  const handleAnswer = (answer) => {
    setAnswers((previousAnswers) =>
      previousAnswers.map((previousAnswer, index) =>
        index === currentQuestion ? answer : previousAnswer
      )
    );
  };

  const handleNext = () => {
    if (!selectedAnswer) return;
    if (currentQuestion === QUESTIONS.length - 1) {
      setShowReport(true);
      return;
    }
    setCurrentQuestion((index) => index + 1);
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((index) => index - 1);
    }
  };

  const handleReplay = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setCurrentQuestion(0);
    setShowReport(false);
  };

  return (
    <div className="quiz-app">
      <div className="quiz-header">
        <button
          type="button"
          className="quiz-arcade-btn"
          onClick={onBack}
          aria-label="Back to arcade"
        >
          <ArrowLeft size={13} />
          <span>Arcade</span>
        </button>
        <div className="quiz-system-name">
          <Terminal size={14} />
          <span>BHOOMI.EXE DIAGNOSTICS</span>
        </div>
      </div>

      <div className="quiz-console">
        <div className="quiz-console-title">
          <div>
            <h2>Bhoomi.exe Personality Diagnostics</h2>
            <p>PERSONALITY SCAN // PLEASE SELECT THE MOST LIKELY RESPONSE</p>
          </div>
          <span className="quiz-console-light" aria-label="System ready" />
        </div>

        <div className="quiz-progress">
          <div className="quiz-progress-labels">
            <span>
              {showReport
                ? 'DIAGNOSTICS COMPLETE'
                : `QUESTION ${String(currentQuestion + 1).padStart(2, '0')} / ${String(QUESTIONS.length).padStart(2, '0')}`}
            </span>
            <span>{answeredCount} / {QUESTIONS.length} ANSWERED</span>
          </div>
          <div
            className="quiz-progress-track"
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={QUESTIONS.length}
            aria-valuenow={showReport ? QUESTIONS.length : currentQuestion + 1}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {showReport ? (
            <motion.section
              key="diagnostic-report"
              className="quiz-report"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="quiz-report-status">
                <CheckCircle2 size={15} />
                <span>SCAN COMPLETE // 0 ERRORS, 1 VERY SILLY CONCLUSION</span>
              </div>
              <div className="quiz-classification">
                <span>FAKE SYSTEM CLASSIFICATION</span>
                <strong>{diagnostic.classification}</strong>
              </div>
              <h3>{diagnostic.headline}</h3>
              <p>{diagnostic.description}</p>
              <button
                type="button"
                className="quiz-replay-btn"
                onClick={handleReplay}
              >
                <RotateCcw size={14} />
                <span>Run diagnostics again</span>
              </button>
            </motion.section>
          ) : (
            <motion.section
              key={question.id}
              className="quiz-question"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              <div className="quiz-question-system">{question.system}</div>
              <h3>{question.prompt}</h3>
              <div
                className="quiz-options"
                role="group"
                aria-label={`Answers for question ${currentQuestion + 1}`}
              >
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswer === option.result;
                  return (
                    <button
                      key={`${question.id}-${index}`}
                      type="button"
                      className={`quiz-option${isSelected ? ' is-selected' : ''}`}
                      onClick={() => handleAnswer(option.result)}
                      aria-pressed={isSelected}
                    >
                      <span className="quiz-option-key">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="quiz-navigation">
                <button
                  type="button"
                  className="quiz-back-btn"
                  onClick={handleBack}
                  disabled={currentQuestion === 0}
                >
                  <ChevronLeft size={15} />
                  <span>Back</span>
                </button>
                <button
                  type="button"
                  className="quiz-next-btn"
                  onClick={handleNext}
                  disabled={!selectedAnswer}
                >
                  <span>
                    {currentQuestion === QUESTIONS.length - 1
                      ? 'Run diagnostics'
                      : 'Next'}
                  </span>
                  {currentQuestion === QUESTIONS.length - 1 ? (
                    <Sparkles size={14} />
                  ) : (
                    <ChevronRight size={15} />
                  )}
                </button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
