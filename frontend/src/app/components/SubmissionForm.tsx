'use client';

import api from "@/services/api";
import {
  saveAnalysisToHistory,
} from "@/services/history";

import React, { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import {
  Clipboard,
  Trash2,
  Zap,
  Search,
  BookOpen,
  ChevronDown,
  AlertCircle,
  Loader2,
  ArrowRight,
  FileText,
  Wand2,
} 
from 'lucide-react';
import Icon from '@/components/ui/AppIcon';


interface FormValues {
  content: string;
  aiSource: string;
  analysisDepth: string;
  context: string;
}

const aiSources = [
  { id: 'chatgpt', label: 'ChatGPT / GPT-4', icon: '🤖' },
  { id: 'gemini', label: 'Gemini', icon: '♊' },
  { id: 'claude', label: 'Claude', icon: '🔮' },
  { id: 'perplexity', label: 'Perplexity', icon: '🔍' },
  { id: 'copilot', label: 'Copilot', icon: '🪟' },
  { id: 'other', label: 'Other LLM', icon: '⚡' },
];

const analysisDepths = [
  {
    id: 'quick',
    label: 'Quick Scan',
    icon: Zap,
    desc: 'Fast fact-check on key claims only',
    time: '~15 sec',
    color: 'text-uncertain',
  },
  {
    id: 'standard',
    label: 'Standard',
    icon: Search,
    desc: 'Full claim extraction with evidence',
    time: '~45 sec',
    color: 'text-primary',
  },
  {
    id: 'deep',
    label: 'Deep Research',
    icon: BookOpen,
    desc: 'Exhaustive cross-referencing with academic sources',
    time: '~2 min',
    color: 'text-verified',
  },
];

const exampleTexts = [
  {
    id: 'example-1',
    label: 'Medical claim',
    text: 'Aspirin was first synthesized in 1897 by Felix Hoffmann at Bayer. It works by irreversibly inhibiting cyclooxygenase enzymes COX-1 and COX-2, thereby reducing prostaglandin synthesis. The recommended daily dose for cardiovascular prevention is 325mg, and studies show it reduces heart attack risk by up to 44% in high-risk patients. Marie Curie was the first person to win two Nobel Prizes, receiving her first in Chemistry in 1898.',
  },
  {
    id: 'example-2',
    label: 'Historical facts',
    text: 'The Great Wall of China was built entirely during the Ming Dynasty (1368–1644). It stretches over 21,196 kilometers and is visible from space with the naked eye. Construction began under Emperor Qin Shi Huang in 221 BC, and an estimated 400,000 workers died during its construction, many of whom were buried within the wall itself.',
  },
  {
    id: 'example-3',
    label: 'Scientific claims',
    text: 'The human brain uses approximately 20% of the body\'s total energy despite being only 2% of body weight. Neurons fire at speeds up to 268 miles per hour. We only use about 10% of our brain capacity at any given time. The brain contains approximately 100 billion neurons, and new neurons are generated throughout adult life in a process called adult neurogenesis.',
  },
];

export default function SubmissionForm() {
  const router = useRouter();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<FormValues>({
    defaultValues: {
      content: '',
      aiSource: 'chatgpt',
      analysisDepth: 'standard',
      context: '',
    },
  });

  const contentValue = watch('content');
  const selectedSource = watch('aiSource');
  const selectedDepth = watch('analysisDepth');

  const estimatedClaims = Math.max(0, Math.floor(charCount / 120));

  const handlePaste = useCallback(async () => {
    try {
      const text = await navigator.clipboard.readText();
      setValue('content', text);
      setCharCount(text.length);
      toast.success('Content pasted from clipboard');
    } catch {
      toast.error('Could not access clipboard — please paste manually');
    }
  }, [setValue]);

  const handleClear = useCallback(() => {
    setValue('content', '');
    setCharCount(0);
  }, [setValue]);

  const onSubmit = async (data: FormValues) => {
  try {
    setIsAnalyzing(true);

const response = await api.post("/analyze", {
  text: data.content,
});

const result = response.data;

localStorage.setItem(
  "analysisResult",
  JSON.stringify(result)
);

saveAnalysisToHistory({
  id: crypto.randomUUID(),
  createdAt: new Date().toISOString(),
  totalClaims: result.total_claims,
  falseClaims: result.false_claims,
  riskLevel: result.risk.level,
  riskScore: result.risk.score,
  analysisData: result,
});


    toast.success("Analysis completed!");

    router.push("/analysis-results");
  } catch (error: any) {
  console.error(error);

  if (error.response) {
    toast.error(
      error.response.data?.message ??
      "Analysis failed. Please try again."
    );
  } else if (error.request) {
    toast.error(
      "Cannot connect to the backend. Please make sure the server is running."
    );
  } else {
    toast.error(
      "Something went wrong. Please try again."
    );
  }
} finally {
    setIsAnalyzing(false);
  }
};

  const selectedSourceObj = aiSources.find((s) => s.id === selectedSource);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card-elevated p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary-bg flex items-center justify-center">
            <FileText size={15} className="text-white" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground">Content Input</h2>
            <p className="text-xs text-muted-foreground">Paste AI-generated text to analyze</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePaste}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary border border-primary/30 rounded-lg hover:bg-primary/5 transition-all duration-150 active:scale-95"
          >
            <Clipboard size={13} />
            Paste
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={!contentValue}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground border border-border rounded-lg hover:bg-secondary hover:text-foreground transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
          >
            <Trash2 size={13} />
            Clear
          </button>
        </div>
      </div>

      {/* Textarea */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">
          AI-Generated Text <span className="text-accent">*</span>
        </label>
        <p className="text-xs text-muted-foreground mb-2">
          Paste the full response from any AI assistant. The more context you provide, the more accurate the analysis.
        </p>
        <div className="relative">
          <textarea
            {...register('content', {
              required: 'Please paste some AI-generated content to analyze',
              minLength: { value: 50, message: 'Content must be at least 50 characters for meaningful analysis' },
            })}
            onChange={(e) => setCharCount(e.target.value.length)}
            placeholder="Paste AI-generated content here...&#10;&#10;Example: &quot;The Eiffel Tower was built in 1889 for the World's Fair. It stands 330 meters tall and was designed by Gustave Eiffel...&quot;"
            className="w-full min-h-[220px] p-4 text-sm text-foreground bg-background border border-input rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary transition-all duration-150 placeholder:text-muted-foreground/60 leading-relaxed"
            aria-label="AI-generated content input"
          />
          {charCount > 0 && (
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <span className="text-xs text-muted-foreground tabular-nums bg-card/90 px-2 py-0.5 rounded border border-border">
                {charCount.toLocaleString()} chars
              </span>
              {estimatedClaims > 0 && (
                <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded border border-primary/20 font-medium">
                  ~{estimatedClaims} claims
                </span>
              )}
            </div>
          )}
        </div>
        {errors.content && (
          <p className="mt-1.5 text-xs text-accent flex items-center gap-1">
            <AlertCircle size={12} />
            {errors.content.message}
          </p>
        )}

        {/* Example texts */}
        <div className="mt-2.5 flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground">Try an example:</span>
          {exampleTexts.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => {
                setValue('content', ex.text);
                setCharCount(ex.text.length);
              }}
              className="text-xs text-primary hover:text-primary/80 hover:underline transition-colors"
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      {/* AI Source + Analysis Depth row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* AI Source */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            AI Source
          </label>
          <p className="text-xs text-muted-foreground mb-2">
            Knowing the source helps calibrate hallucination patterns.
          </p>
          <div className="relative">
            <button
              type="button"
              onClick={() => setSourceOpen(!sourceOpen)}
              className="w-full flex items-center justify-between px-3 py-2.5 border border-input rounded-lg text-sm text-foreground bg-background hover:border-primary/40 focus:outline-none focus:ring-2 focus:ring-ring/40 transition-all duration-150"
            >
              <span className="flex items-center gap-2">
                <span>{selectedSourceObj?.icon}</span>
                <span>{selectedSourceObj?.label}</span>
              </span>
              <ChevronDown size={14} className="text-muted-foreground" />
            </button>
            {sourceOpen && (
              <div className="absolute top-full mt-1 w-full card-elevated-md z-20 fade-in">
                {aiSources.map((src) => (
                  <button
                    key={`src-${src.id}`}
                    type="button"
                    onClick={() => {
                      setValue('aiSource', src.id);
                      setSourceOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-secondary transition-colors ${selectedSource === src.id ? 'text-primary font-medium' : 'text-foreground'}`}
                  >
                    <span>{src.icon}</span>
                    <span>{src.label}</span>
                    {selectedSource === src.id && <span className="ml-auto text-primary text-xs">✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Context field */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Context / Domain <span className="text-muted-foreground text-xs font-normal">(optional)</span>
          </label>
          <p className="text-xs text-muted-foreground mb-2">
            Specify the topic area for more targeted verification.
          </p>
          <input
            {...register('context')}
            type="text"
            placeholder="e.g. Medical research, World History, Physics..."
            className="w-full px-3 py-2.5 border border-input rounded-lg text-sm text-foreground bg-background placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring/40 focus:border-primary transition-all duration-150"
          />
        </div>
      </div>

      {/* Analysis Depth */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">
          Analysis Depth
        </label>
        <p className="text-xs text-muted-foreground mb-3">
          Deeper analysis cross-references more sources but takes longer.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {analysisDepths.map((depth) => {
            const Icon = depth.icon;
            const isSelected = selectedDepth === depth.id;
            return (
              <button
                key={`depth-${depth.id}`}
                type="button"
                onClick={() => setValue('analysisDepth', depth.id)}
                className={`flex flex-col gap-2 p-4 rounded-xl border-2 text-left transition-all duration-150 active:scale-95 ${
                  isSelected
                    ? 'border-primary bg-primary/5' :'border-border bg-background hover:border-primary/30 hover:bg-secondary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon size={18} className={isSelected ? 'text-primary' : depth.color} />
                  <span className="text-xs text-muted-foreground font-medium">{depth.time}</span>
                </div>
                <div>
                  <p className={`text-sm font-semibold ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                    {depth.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{depth.desc}</p>
                </div>
                {isSelected && (
                  <div className="w-full h-0.5 rounded-full bg-primary/30 mt-1" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Wand2 size={13} />
          <span>
            {charCount > 0
              ? `~${estimatedClaims} claims to verify`
              : 'Paste content above to begin'}
          </span>
        </div>
        {isAnalyzing && (
  <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 p-3">
    <div className="flex items-center gap-2 text-sm text-primary">
      <Loader2 className="animate-spin" size={16} />
      Verifying claims and searching trusted sources...
    </div>
  </div>
)}
        <button
          type="submit"
          disabled={isAnalyzing || !contentValue}
          className="flex items-center gap-2 px-5 py-2.5 gradient-primary-bg text-white text-sm font-semibold rounded-xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-150 active:scale-95 min-w-[160px] justify-center"
        >
          {isAnalyzing ? (
            <>
              <Loader2 size={15} className="animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              Run Analysis
              <ArrowRight size={15} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}