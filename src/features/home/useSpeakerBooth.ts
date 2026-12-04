import { useCallback, useEffect, useRef, useState } from 'react';

const TOPICS = [
  'Should every student learn to negotiate?',
  'Is consistency more important than talent?',
  'What makes a community worth belonging to?',
  'Does technology make us better listeners?',
  'Should failure be part of the curriculum?',
  'Can a small habit change the direction of a career?',
  'Is curiosity a more valuable skill than confidence?',
];

type RecognitionEvent = { results: ArrayLike<ArrayLike<{ transcript: string }>> };
type RecognitionInstance = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
};
type RecognitionConstructor = new () => RecognitionInstance;
type SpeechWindow = Window & {
  SpeechRecognition?: RecognitionConstructor;
  webkitSpeechRecognition?: RecognitionConstructor;
};

export function useSpeakerBooth() {
  const [topic, setTopic] = useState('');
  const [seconds, setSeconds] = useState(30);
  const [elapsedSeconds, setElapsedSeconds] = useState(30);
  const [running, setRunning] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [microphone, setMicrophone] = useState<'idle' | 'requesting' | 'ready' | 'unavailable' | 'denied'>('idle');
  const [waveform, setWaveform] = useState<number[]>(Array.from({ length: 36 }, () => 8));
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef<RecognitionInstance | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const frameRef = useRef<number | null>(null);
  const endedRef = useRef(false);
  const startedAtRef = useRef(0);

  const releaseMedia = useCallback(() => {
    recognitionRef.current?.stop();
    recognitionRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    void audioContextRef.current?.close();
    audioContextRef.current = null;
  }, []);

  const finish = useCallback(() => {
    endedRef.current = true;
    setRunning(false);
    setElapsedSeconds(Math.max(1, Math.min(30, Math.round((Date.now() - startedAtRef.current) / 1000))));
    setSeconds(0);
    releaseMedia();
  }, [releaseMedia]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (running && seconds === 0) finish();
  }, [running, seconds, finish]);

  useEffect(() => () => releaseMedia(), [releaseMedia]);

  const start = useCallback(async () => {
    releaseMedia();
    endedRef.current = false;
    setTopic(TOPICS[Math.floor(Math.random() * TOPICS.length)]);
    setSeconds(30);
    setElapsedSeconds(30);
    startedAtRef.current = Date.now();
    setTranscript('');
    setWaveform(Array.from({ length: 36 }, () => 8));
    setRunning(true);
    setMicrophone('requesting');

    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition;
    setSpeechSupported(Boolean(Recognition));

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicrophone('unavailable');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (endedRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      setMicrophone('ready');
      const AudioContextClass = window.AudioContext;
      if (AudioContextClass) {
        const context = new AudioContextClass();
        audioContextRef.current = context;
        const analyser = context.createAnalyser();
        analyser.fftSize = 128;
        context.createMediaStreamSource(stream).connect(analyser);
        const samples = new Uint8Array(analyser.frequencyBinCount);
        const draw = () => {
          analyser.getByteFrequencyData(samples);
          const bars = Array.from({ length: 36 }, (_, index) => {
            const sample = samples[Math.floor((index / 36) * samples.length)] ?? 0;
            return Math.max(7, Math.min(100, sample / 2.2));
          });
          setWaveform(bars);
          frameRef.current = requestAnimationFrame(draw);
        };
        draw();
      }
      if (Recognition) {
        const recognition = new Recognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-IN';
        recognition.onresult = (event) => {
          const words: string[] = [];
          for (let index = 0; index < event.results.length; index += 1) {
            words.push(event.results[index][0]?.transcript ?? '');
          }
          setTranscript(words.join(' ').trim());
        };
        recognition.onerror = () => setSpeechSupported(false);
        recognitionRef.current = recognition;
        try { recognition.start(); } catch { setSpeechSupported(false); }
      }
    } catch {
      setMicrophone('denied');
    }
  }, [releaseMedia]);

  const wordCount = transcript.trim() ? transcript.trim().split(/\s+/).length : 0;
  const fillers = (transcript.match(/\b(um|uh|like|basically|actually|you know)\b/gi) ?? []).length;
  const wordsPerMinute = Math.round((wordCount / Math.max(1, elapsedSeconds)) * 60);
  const fluency = Math.min(100, Math.max(0, Math.round((wordCount / 60) * 100 - fillers * 2)));
  const topicWords = topic.toLowerCase().split(/[^a-z]+/).filter((word) => word.length > 3);
  const spokenWords = new Set(transcript.toLowerCase().split(/[^a-z]+/).filter((word) => word.length > 3));
  const topicRelevance = topicWords.length ? Math.round((topicWords.filter((word) => spokenWords.has(word)).length / topicWords.length) * 100) : 0;

  return {
    topic, seconds, running, transcript, setTranscript, microphone, waveform,
    speechSupported, wordCount, fillers, wordsPerMinute, fluency, topicRelevance,
    start, stop: finish,
  };
}
