import { useCallback, useState } from "react";
import { useActor } from "./useActor";

export function useBackendMutations() {
  const { actor } = useActor();
  const [subscribing, setSubscribing] = useState(false);
  const [submittingPlan, setSubmittingPlan] = useState(false);

  const addSubscriber = useCallback(
    async (email: string): Promise<boolean> => {
      if (!actor) return false;
      setSubscribing(true);
      try {
        await actor.addSubscriber(email);
        return true;
      } catch {
        return false;
      } finally {
        setSubscribing(false);
      }
    },
    [actor],
  );

  const submitPlanInquiry = useCallback(
    async (name: string, email: string, plan: string): Promise<boolean> => {
      if (!actor) return false;
      setSubmittingPlan(true);
      try {
        await actor.submitPlanInquiry(name, email, plan);
        return true;
      } catch {
        return false;
      } finally {
        setSubmittingPlan(false);
      }
    },
    [actor],
  );

  return { addSubscriber, subscribing, submitPlanInquiry, submittingPlan };
}
