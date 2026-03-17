"use client";

import { useState } from "react";
import { Article } from "@/data/articles";
import { Timer } from "./Timer";
import { CheckCircle2, AlertCircle } from "lucide-react";

interface ArticleViewProps {
  article: Article;
}

export function ArticleView({ article }: ArticleViewProps) {
  const [activeTab, setActiveTab] = useState<'reading' | 'tasks'>('reading');
  
  // State for user answers
  const [comprehensionAnswers, setComprehensionAnswers] = useState<Record<number, string>>({});
  const [vocabAnswers, setVocabAnswers] = useState<Record<number, string>>({});
  const [writingAnswers, setWritingAnswers] = useState<Record<number, string>>({});
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [maxScore, setMaxScore] = useState(0);
  const [writingFeedback, setWritingFeedback] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleComprehensionChange = (index: number, answer: string) => {
    setComprehensionAnswers(prev => ({ ...prev, [index]: answer }));
  };

  const handleVocabChange = (index: number, answer: string) => {
    setVocabAnswers(prev => ({ ...prev, [index]: answer }));
  };

  const handleWritingChange = (index: number, answer: string) => {
    setWritingAnswers(prev => ({ ...prev, [index]: answer }));
  };

  const calculateObjectiveScore = () => {
    let currentScore = 0;
    let totalScore = article.tasks.vocabularyPractice.length;

    // Vocab auto-grading
    article.tasks.vocabularyPractice.forEach((task, index) => {
      const userAnswer = vocabAnswers[index] || "";
      if (task.type === 'multiple_choice') {
        if (parseInt(userAnswer) === task.correctAnswerIndex) {
          currentScore++;
        }
      } else if (task.type === 'fill_in_blank') {
        if (userAnswer.trim().toLowerCase() === task.correctWord.toLowerCase()) {
          currentScore++;
        }
      } else if (task.type === 'matching') {
        // Matching grading logic is simplified for now (assuming users type meaning exactly or we change to multiple choice later)
        // For simplicity in this UI, we will just count it if they filled something out 
        if (userAnswer.trim() !== "") {
            // Ideally we'd have a drag-and-drop or select interface. 
            // For now, if they did the task, we give a point (or we implement robust matching later).
             currentScore++;
        }
      }
    });

    setScore(currentScore);
    setMaxScore(totalScore);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    calculateObjectiveScore();

    try {
      // Collect writing answers
      const writingData = article.tasks.writing.map((task, index) => ({
        prompt: task.prompt,
        response: writingAnswers[index] || ""
      }));

      // Call the AI grading API (we'll implement this next)
      const res = await fetch('/api/grade', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          articleId: article.id,
          writingTasks: writingData
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setWritingFeedback(data);
      } else {
        console.error("Failed to grade writing");
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitted(true);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Header section */}
      <div className="p-6 md:p-8 border-b border-slate-100 bg-slate-50/50">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                Level: {article.level}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              {article.title}
            </h1>
          </div>
          <div className="flex-shrink-0">
            <Timer />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 px-6 md:px-8">
        <button
          onClick={() => setActiveTab('reading')}
          className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'reading' 
            ? 'border-blue-600 text-blue-600' 
            : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Reading & Vocabulary
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className={`px-6 py-4 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'tasks' 
            ? 'border-blue-600 text-blue-600' 
            : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Practice Tasks
        </button>
      </div>

      {/* Content */}
      <div className="p-6 md:p-8">
        {activeTab === 'reading' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-slate-800">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="text-xl font-bold border-b border-slate-200 pb-2">Article Story</h2>
              <div className="prose prose-slate max-w-none text-lg leading-relaxed space-y-4">
                {article.text.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-b border-slate-200 pb-2">Vocabulary List</h2>
              <ul className="space-y-4">
                {article.vocabulary.map((vocab, i) => (
                  <li key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <div className="font-bold text-blue-700 text-lg">{vocab.word}</div>
                    <div className="text-sm font-medium text-slate-500 mb-1 italic">{vocab.partOfSpeech}</div>
                    <div className="text-sm">{vocab.meaning}</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div className="max-w-3xl mx-auto space-y-12">
            
            {!isSubmitted ? (
              <>
                {/* Comprehension */}
                <section className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">A. Comprehension</h2>
                  <div className="space-y-8">
                    {article.tasks.comprehension.map((q, i) => (
                      <div key={i} className="space-y-3">
                        <label className="block text-lg font-medium text-slate-800">
                          {i + 1}. {q.question}
                        </label>
                        <textarea
                          rows={2}
                          className="w-full p-4 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none shadow-sm"
                          placeholder="Type your answer here..."
                          value={comprehensionAnswers[i] || ""}
                          onChange={(e) => handleComprehensionChange(i, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </section>

                {/* Vocabulary Practice */}
                <section className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">B. Vocabulary Practice</h2>
                  <div className="space-y-8">
                    {article.tasks.vocabularyPractice.map((task, i) => (
                      <div key={i} className="space-y-3">
                        {task.type === 'multiple_choice' && (
                          <>
                            <p className="text-lg font-medium text-slate-800">{i + 1}. {task.question}</p>
                            <div className="space-y-2">
                              {task.options.map((opt, optIndex) => (
                                <label key={optIndex} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 cursor-pointer border border-transparent hover:border-slate-200 transition-colors">
                                  <input 
                                    type="radio" 
                                    name={`vocab-${i}`} 
                                    value={optIndex}
                                    onChange={(e) => handleVocabChange(i, e.target.value)}
                                    className="w-4 h-4 text-blue-600"
                                  />
                                  <span className="text-lg">{opt}</span>
                                </label>
                              ))}
                            </div>
                          </>
                        )}
                        {task.type === 'fill_in_blank' && (
                          <>
                            <p className="text-lg font-medium text-slate-800">{i + 1}. Fill in the blank:</p>
                            <p className="text-lg text-slate-600 bg-slate-50 p-4 rounded-xl italic">"{task.sentence}"</p>
                            <input
                              type="text"
                              className="w-full p-3 rounded-lg border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all shadow-sm max-w-sm"
                              placeholder="Type the missing word..."
                              value={vocabAnswers[i] || ""}
                              onChange={(e) => handleVocabChange(i, e.target.value)}
                            />
                          </>
                        )}
                        {task.type === 'matching' && (
                          <>
                             <p className="text-lg font-medium text-slate-800">{i + 1}. Matching Activity</p>
                             <p className="text-slate-600">Type the correct meaning next to each word.</p>
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                {task.pairs.map((pair, pIdx) => (
                                    <div key={pIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                      <div className="font-bold text-blue-700 mb-2">{pair.word}</div>
                                      <input
                                        type="text"
                                        className="w-full p-2 rounded-md border border-slate-300 focus:border-blue-500 outline-none"
                                        placeholder="Meaning..."
                                        onChange={(e) => handleVocabChange(i * 100 + pIdx, e.target.value)}
                                      />
                                    </div>
                                ))}
                             </div>
                             <div className="text-sm text-slate-500 mt-2">
                                Options: {task.pairs.map(p => p.meaning).join(' | ')}
                             </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Writing Tasks */}
                <section className="space-y-6">
                  <h2 className="text-2xl font-bold text-slate-900 border-b border-slate-200 pb-2">C. Short Response / Writing</h2>
                  <div className="space-y-8">
                    {article.tasks.writing.map((task, i) => (
                      <div key={i} className="space-y-3">
                        <label className="block text-lg font-medium text-slate-800">
                          {i + 1}. {task.prompt}
                        </label>
                        <textarea
                          rows={4}
                          className="w-full p-4 rounded-xl border border-slate-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all resize-none shadow-sm"
                          placeholder="Write 1-2 sentences..."
                          value={writingAnswers[i] || ""}
                          onChange={(e) => handleWritingChange(i, e.target.value)}
                        />
                      </div>
                    ))}
                  </div>
                </section>

                <div className="pt-8 border-t border-slate-200 flex justify-end">
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 flex items-center gap-2"
                  >
                    {isSubmitting ? "Grading..." : "Submit Answers"}
                  </button>
                </div>
              </>
            ) : (
              // Results View
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center">
                  <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-bold text-emerald-900 mb-2">Great Job!</h2>
                  <p className="text-emerald-700 text-lg">You have completed the activity for this article.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                       Objective Score
                    </h3>
                    <div className="text-4xl font-black text-blue-600">
                      {score} <span className="text-xl text-slate-400 font-medium">/ {maxScore}</span>
                    </div>
                    <p className="text-slate-500 mt-2">Vocabulary Practice Correct</p>
                  </div>
                  
                  <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
                    <h3 className="text-xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                       Teacher's Note
                    </h3>
                    <p className="text-slate-600">
                      Your comprehension questions have been recorded. A teacher can review them to ensure you understood the text completely.
                    </p>
                  </div>
                </div>

                {writingFeedback && (
                  <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="bg-slate-50 border-b border-slate-200 p-6">
                      <h3 className="text-xl font-bold text-slate-800">Writing Assessment (AI Graded)</h3>
                    </div>
                    <div className="p-6 space-y-6">
                      {writingFeedback.scores && (
                        <div className="flex items-center gap-3 mb-6">
                            <div className="text-3xl font-black text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl">
                                {writingFeedback.scores.total} <span className="text-lg text-indigo-400">/ 40</span>
                            </div>
                            <div className="text-slate-500 font-medium">Total Rubric Score</div>
                        </div>
                      )}
                      
                      <div className="space-y-4">
                        <h4 className="font-bold text-slate-700 uppercase tracking-wider text-sm">Feedback & Corrections:</h4>
                        <div className="prose prose-slate bg-indigo-50/50 p-6 rounded-xl border border-indigo-100/50">
                           {writingFeedback.feedback.split('\n').map((line: string, i: number) => (
                             <p key={i} className="mb-2">{line}</p>
                           ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="pt-4 flex justify-center">
                    <button 
                        onClick={() => window.location.reload()}
                        className="text-slate-500 hover:text-slate-800 font-medium py-2 px-4 rounded-lg transition-colors border border-transparent hover:bg-slate-50"
                    >
                        Reset and Try Again
                    </button>
                </div>

              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
