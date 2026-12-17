"use client";
import { useEffect, useState } from "react";
import type { AvailabilityResponse, CabinId } from "../../lib/availability/types";

export function useAvailability(cabin: CabinId, enabled: boolean) {
  const [received, setReceived] = useState<{
    cabin: CabinId;
    data: AvailabilityResponse | null;
  } | null>(null);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    fetch(`/api/availability?${new URLSearchParams({ cabin })}`, {
      signal: controller.signal,
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Availability unavailable");
        const data: AvailabilityResponse = await response.json();
        if (data.cabin !== cabin || !Array.isArray(data.blockedPeriods))
          throw new Error("Availability unavailable");
        if (active && !controller.signal.aborted) setReceived({ cabin, data });
      })
      .catch(() => {
        if (active) setReceived({ cabin, data: null });
      })
      .finally(() => clearTimeout(timer));
    return () => {
      active = false;
      controller.abort();
      clearTimeout(timer);
    };
  }, [cabin, enabled]);
  return {
    loading: !enabled || received?.cabin !== cabin,
    data: received?.cabin === cabin ? received.data : null,
    update: (data: AvailabilityResponse) => setReceived({ cabin, data }),
  };
}
