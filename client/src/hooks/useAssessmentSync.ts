/**
 * useAssessmentSync — Auto-syncs assessment data from localStorage to cloud DB
 * when user is authenticated. Runs once on login.
 * 
 * Flow:
 * 1. User completes quiz → data saved to localStorage
 * 2. User registers/logs in → this hook detects auth + localStorage data
 * 3. Checks if server already has data → if not, syncs localStorage → server
 * 4. Marks sync as done to avoid repeated calls
 */
import { useEffect, useRef } from "react";
import { trpc } from "@/lib/trpc";
import { loadAssessment } from "@/pages/Assessment";

const SYNC_FLAG_KEY = "bigmanz_assessment_synced";

export function useAssessmentSync(isAuthenticated: boolean) {
  const hasSynced = useRef(false);

  const { data: serverAssessment, isLoading } = trpc.assessment.get.useQuery(undefined, {
    enabled: isAuthenticated,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const saveMutation = trpc.assessment.save.useMutation();

  useEffect(() => {
    // Only run once per session
    if (hasSynced.current) return;
    if (!isAuthenticated) return;
    if (isLoading) return;

    // If server already has data, mark as synced
    if (serverAssessment) {
      hasSynced.current = true;
      localStorage.setItem(SYNC_FLAG_KEY, "true");
      return;
    }

    // Check if we already synced this session
    const alreadySynced = localStorage.getItem(SYNC_FLAG_KEY);
    if (alreadySynced === "true") {
      hasSynced.current = true;
      return;
    }

    // Load from localStorage
    const localAnswers = loadAssessment();
    if (!localAnswers) {
      hasSynced.current = true;
      return;
    }

    // Sync to server
    hasSynced.current = true;
    saveMutation.mutate(
      {
        answers: localAnswers,
        recommendation: null, // Will be generated server-side or on next view
      },
      {
        onSuccess: () => {
          localStorage.setItem(SYNC_FLAG_KEY, "true");
          console.log("[AssessmentSync] Successfully synced assessment to cloud");
        },
        onError: (err) => {
          // Allow retry on next load
          hasSynced.current = false;
          console.error("[AssessmentSync] Failed to sync:", err);
        },
      }
    );
  }, [isAuthenticated, isLoading, serverAssessment, saveMutation]);
}
