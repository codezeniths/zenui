"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import type { ProgressLoaderStatus, ProgressStep } from "../types";

export interface UseStepProgressOptions {
  steps: ProgressStep[];
  autoAdvance?: boolean | undefined;
  stepDurationMs?: number | undefined;
  initialStepIndex?: number | undefined;
  onComplete?: (() => void) | undefined;
  onError?: ((error: Error) => void) | undefined;
}

export function useStepProgress({
  steps,
  autoAdvance = false,
  stepDurationMs = 2500,
  initialStepIndex = 0,
  onComplete,
  onError,
}: UseStepProgressOptions) {
  const [currentStepIndex, setCurrentStepIndex] = useState(initialStepIndex);
  const currentStepIndexRef = useRef(initialStepIndex);
  const [status, setStatus] = useState<ProgressLoaderStatus>("loading");
  const [stepProgress, setStepProgressState] = useState<number | undefined>(
    undefined,
  );
  const [errorMessage, setErrorMessage] = useState<string | undefined>(
    undefined,
  );

  useEffect(() => {
    currentStepIndexRef.current = currentStepIndex;
  }, [currentStepIndex]);

  const totalSteps = steps.length;

  const progressPercentage = useMemo(() => {
    if (totalSteps === 0) return 0;
    if (status === "success") return 100;
    const intra = stepProgress !== undefined ? stepProgress / 100 : 0.4;
    const raw = (currentStepIndex + intra) / totalSteps;
    return Math.min(100, Math.max(0, Math.round(raw * 100)));
  }, [totalSteps, status, currentStepIndex, stepProgress]);

  const setSuccess = useCallback(() => {
    setStatus("success");
    setStepProgressState(100);
    onComplete?.();
  }, [onComplete]);

  const setError = useCallback(
    (msg?: string) => {
      setStatus("error");
      setErrorMessage(msg);
      onError?.(new Error(msg ?? "Step execution failed"));
    },
    [onError],
  );

  const nextStep = useCallback(() => {
    const next = currentStepIndexRef.current + 1;
    if (next >= totalSteps) {
      setSuccess();
      return;
    }
    currentStepIndexRef.current = next;
    setCurrentStepIndex(next);
    setStepProgressState(undefined);
  }, [totalSteps, setSuccess]);

  const prevStep = useCallback(() => {
    setCurrentStepIndex((prev) => {
      const next = Math.max(0, prev - 1);
      currentStepIndexRef.current = next;
      return next;
    });
    setStepProgressState(undefined);
  }, []);

  const setStep = useCallback(
    (index: number) => {
      const clamped = Math.min(Math.max(0, index), Math.max(0, totalSteps - 1));
      currentStepIndexRef.current = clamped;
      setCurrentStepIndex(clamped);
      setStepProgressState(undefined);
    },
    [totalSteps],
  );

  const setStepProgress = useCallback(
    (
      action:
        number | undefined | ((prev: number | undefined) => number | undefined),
    ) => {
      setStepProgressState((prev) => {
        const nextVal = typeof action === "function" ? action(prev) : action;
        if (nextVal === undefined) return undefined;
        return Math.min(100, Math.max(0, nextVal));
      });
    },
    [],
  );

  const reset = useCallback(() => {
    currentStepIndexRef.current = initialStepIndex;
    setCurrentStepIndex(initialStepIndex);
    setStatus("loading");
    setStepProgressState(undefined);
    setErrorMessage(undefined);
  }, [initialStepIndex]);

  useEffect(() => {
    if (!autoAdvance || status !== "loading" || totalSteps === 0) {
      return;
    }

    const timer = setInterval(() => {
      const next = currentStepIndexRef.current + 1;
      if (next >= totalSteps) {
        clearInterval(timer);
        setSuccess();
        return;
      }
      currentStepIndexRef.current = next;
      setCurrentStepIndex(next);
    }, stepDurationMs);

    return () => clearInterval(timer);
  }, [autoAdvance, status, totalSteps, stepDurationMs, setSuccess]);

  return {
    currentStepIndex,
    status,
    progressPercentage,
    stepProgress,
    errorMessage,
    nextStep,
    prevStep,
    previousStep: prevStep,
    setStep,
    setStepProgress,
    setError,
    fail: setError,
    setSuccess,
    complete: setSuccess,
    reset,
  };
}
