import {useCallback, useEffect, useRef, useState} from 'react';
import {useFailureRecovery} from '../context/FailureRecoveryContext';
import {SUPPORTED_LANGUAGES} from '../i18n/translations';
import {Language} from '../types';

interface SpeechRecognitionEventLike {
  results: ArrayLike<ArrayLike<{transcript: string; confidence?: number}> & {isFinal?: boolean}>;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event?: {error?: string}) => void) | null;
  onend: (() => void) | null;
}

export interface VoiceInputMeta {
  confidence?: number;
}

export type VoiceErrorReason =
  | 'simulated'
  | 'permission_denied'
  | 'no_mic'
  | 'no_speech'
  | 'missing_api_key'
  | 'network'
  | 'unsupported'
  | null;

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(reader.error || new Error('Failed to read audio'));
    reader.readAsDataURL(blob);
  });
}

function pickSupportedAudioMime(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    if (typeof MediaRecorder.isTypeSupported === 'function' && MediaRecorder.isTypeSupported(type)) {
      return type;
    }
  }
  return '';
}

/**
 * Accessible dual-mode voice-to-text hook:
 * 1. Uses native Web Speech API with live interim streaming and end-of-speech flush.
 * 2. Automatically falls back to MediaRecorder + /api/transcribe when Web Speech API
 *    is unavailable or blocked in embedded webviews.
 * 3. Preserves existing user input on any failure and reports specific error reasons.
 */
export function useVoiceInput(
  language: Language,
  onTranscript: (text: string, meta?: VoiceInputMeta) => void,
) {
  const {devFlags, isOnline} = useFailureRecovery();
  const [isListening, setIsListening] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [unsupported, setUnsupported] = useState(false);
  const [aiError, setAiError] = useState(false);
  const [errorReason, setErrorReason] = useState<VoiceErrorReason>(null);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [lastPartialTranscript, setLastPartialTranscript] = useState('');

  const onTranscriptRef = useRef(onTranscript);
  onTranscriptRef.current = onTranscript;

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);

  const interimRef = useRef('');
  const finalizedRef = useRef(false);
  const speechBlockedRef = useRef(false);
  const fallbackActiveRef = useRef(false);

  const stopMediaStream = useCallback(() => {
    if (recordTimerRef.current !== null) {
      window.clearTimeout(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      for (const track of mediaStreamRef.current.getTracks()) {
        track.stop();
      }
      mediaStreamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        // Ignore cleanup error
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {
          // Ignore cleanup error
        }
      }
      stopMediaStream();
    };
  }, [stopMediaStream]);

  const clearError = useCallback(() => {
    setUnsupported(false);
    setAiError(false);
    setErrorReason(null);
  }, []);

  const startMediaRecorderFallback = useCallback(async () => {
    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setIsListening(false);
      setUnsupported(true);
      setAiError(true);
      setErrorReason('unsupported');
      return;
    }

    if (!isOnline) {
      setIsListening(false);
      setAiError(true);
      setErrorReason('network');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio: true});
      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const mimeType = pickSupportedAudioMime();
      const recorder = mimeType ? new MediaRecorder(stream, {mimeType}) : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        stopMediaStream();
        setIsListening(false);
        mediaRecorderRef.current = null;

        const recordedType = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, {type: recordedType});
        chunksRef.current = [];

        if (blob.size < 256) {
          setAiError(true);
          setErrorReason('no_speech');
          return;
        }

        setIsTranscribing(true);
        try {
          const audioBase64 = await blobToBase64(blob);
          const res = await fetch('/api/transcribe', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({
              audioBase64,
              mimeType: recordedType,
              language,
            }),
          });

          const data = (await res.json().catch(() => ({}))) as {
            transcript?: string;
            error?: string;
          };

          if (!res.ok) {
            setAiError(true);
            setUnsupported(data.error === 'missing_api_key');
            setErrorReason(data.error === 'missing_api_key' ? 'missing_api_key' : 'network');
            return;
          }

          const transcript = (data.transcript || '').trim();
          if (transcript) {
            setAiError(false);
            setUnsupported(false);
            setErrorReason(null);
            setLastPartialTranscript(transcript);
            onTranscriptRef.current(transcript, {confidence: 0.92});
          } else {
            setAiError(true);
            setErrorReason('no_speech');
          }
        } catch {
          setAiError(true);
          setErrorReason('network');
        } finally {
          setIsTranscribing(false);
        }
      };

      setUnsupported(false);
      setAiError(false);
      setErrorReason(null);
      setLiveTranscript('');
      setIsListening(true);
      recorder.start();

      // Cap single voice clip at 10 seconds for responsive UX
      recordTimerRef.current = window.setTimeout(() => {
        if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
          mediaRecorderRef.current.stop();
        }
      }, 10000);
    } catch (err) {
      stopMediaStream();
      setIsListening(false);
      setAiError(true);
      const name = err instanceof Error ? err.name : '';
      if (name === 'NotAllowedError' || name === 'SecurityError') {
        setErrorReason('permission_denied');
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        setErrorReason('no_mic');
      } else {
        setUnsupported(true);
        setErrorReason('unsupported');
      }
    }
  }, [isOnline, language, stopMediaStream]);

  const toggleListening = useCallback(() => {
    if (typeof window === 'undefined' || isTranscribing) return;

    // Stop active recording / speech recognition cleanly
    if (isListening) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.stop();
        return;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          setIsListening(false);
        }
        return;
      }
    }

    // Developer simulation: AI voice extraction failure (preserves original user text)
    if (devFlags.simulateAiFailure) {
      setIsListening(false);
      setUnsupported(true);
      setAiError(true);
      setErrorReason('simulated');
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec || speechBlockedRef.current) {
      void startMediaRecorderFallback();
      return;
    }

    try {
      const recognition = new SpeechRec();
      const langMeta = SUPPORTED_LANGUAGES.find((l) => l.code === language);
      recognition.lang = langMeta?.bcp47 || 'en-IN';
      recognition.interimResults = true;
      recognition.continuous = false;
      recognition.maxAlternatives = 1;
      interimRef.current = '';
      finalizedRef.current = false;
      fallbackActiveRef.current = false;

      recognition.onresult = (event) => {
        let combined = '';
        let latestConf: number | undefined;
        let hasFinal = false;

        for (let i = 0; i < event.results.length; i += 1) {
          const item = event.results[i];
          const alt = item?.[0];
          if (alt?.transcript) {
            combined += (combined ? ' ' : '') + alt.transcript.trim();
            latestConf = alt.confidence;
          }
          if (item?.isFinal) {
            hasFinal = true;
          }
        }

        const clean = combined.trim();
        if (clean) {
          interimRef.current = clean;
          setLiveTranscript(clean);
          setLastPartialTranscript(clean);
        }

        if (!hasFinal) {
          return;
        }

        finalizedRef.current = true;
        setLiveTranscript('');
        if (clean) {
          setAiError(false);
          setUnsupported(false);
          setErrorReason(null);
          onTranscriptRef.current(clean, {confidence: latestConf});
        } else {
          setAiError(true);
          setErrorReason('no_speech');
        }
        setIsListening(false);
      };

      recognition.onerror = (event) => {
        const errCode = event?.error || '';
        setLiveTranscript('');

        if (interimRef.current && !finalizedRef.current) {
          finalizedRef.current = true;
          setLastPartialTranscript(interimRef.current);
          onTranscriptRef.current(interimRef.current, {confidence: 0.85});
          setIsListening(false);
          return;
        }

        if (
          errCode === 'network' ||
          errCode === 'service-not-allowed' ||
          errCode === 'language-not-supported'
        ) {
          speechBlockedRef.current = true;
          fallbackActiveRef.current = true;
          void startMediaRecorderFallback();
          return;
        }

        setIsListening(false);
        setAiError(true);
        if (errCode === 'not-allowed') {
          setErrorReason('permission_denied');
        } else if (errCode === 'audio-capture') {
          setErrorReason('no_mic');
        } else if (errCode === 'no-speech') {
          setErrorReason('no_speech');
        } else {
          setUnsupported(true);
          setErrorReason('unsupported');
        }
      };

      recognition.onend = () => {
        if (fallbackActiveRef.current) {
          return;
        }
        setLiveTranscript('');
        // Commit captured interim speech if recognition ended before an isFinal frame
        if (!finalizedRef.current && interimRef.current) {
          finalizedRef.current = true;
          onTranscriptRef.current(interimRef.current, {confidence: 0.85});
          setAiError(false);
          setUnsupported(false);
          setErrorReason(null);
        }
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      setUnsupported(false);
      setAiError(false);
      setErrorReason(null);
      setLiveTranscript('');
      setIsListening(true);
      recognition.start();
    } catch {
      void startMediaRecorderFallback();
    }
  }, [
    devFlags.simulateAiFailure,
    isListening,
    isTranscribing,
    language,
    startMediaRecorderFallback,
  ]);

  return {
    isListening,
    isTranscribing,
    unsupported,
    aiError,
    errorReason,
    liveTranscript,
    lastPartialTranscript,
    clearError,
    toggleListening,
  };
}
