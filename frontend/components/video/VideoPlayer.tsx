"use client";

/**
 * VideoPlayer — Task 10.
 *
 * - Fetches its own CloudFront signed URL client-side (never embedded in SSR HTML).
 * - Auto-refreshes the signed URL before it expires so seeking/resume keeps working
 *   after the short TTL.
 * - Resumes from lastPositionSeconds on load.
 * - Syncs progress every SYNC_INTERVAL_SECONDS and on pause/end.
 * - Reports watchPercentage as (currentTime / duration * 100).
 */

import { useRef, useEffect, useCallback, useState } from "react";
import { getVideoSignedUrl } from "@/lib/api/client";

interface VideoPlayerProps {
  courseId: string;
  lessonId: string;
  lastPositionSeconds?: number;
  token: string;
  onLessonComplete?: () => void;
}

const SYNC_INTERVAL_SECONDS = 10;
// Refresh the signed URL this many seconds before it expires, so in-flight
// range requests (seeks/resumes) never hit an expired URL.
const SIGNED_URL_REFRESH_BUFFER_SECONDS = 30;
const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export function VideoPlayer({
  courseId,
  lessonId,
  lastPositionSeconds = 0,
  token,
  onLessonComplete,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastSyncedAt = useRef<number>(0);
  const isSyncing = useRef(false);
  const hasCalledComplete = useRef(false);
  const refreshTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [signedUrl, setSignedUrl] = useState<string | null>(null);
  const [expiresAtMs, setExpiresAtMs] = useState<number | null>(null);
  const [error, setError] = useState(false);

  /** Fetch a fresh signed URL from the backend and schedule the next refresh. */
  const fetchSignedUrl = useCallback(async () => {
    if (!lessonId || !courseId || !token) {
      setError(true);
      return;
    }
    try {
      setError(false);
      const result = await getVideoSignedUrl(lessonId, courseId, token);
      const url = result.signedUrl;
      const expMs = result.expiresAt
        ? new Date(result.expiresAt).getTime()
        : Date.now() + 300_000;
      setSignedUrl(url);
      setExpiresAtMs(expMs);
      scheduleRefresh(expMs);
    } catch {
      setError(true);
    }
  }, [lessonId, courseId, token]);

  /** Schedule a refresh before the current signed URL expires. */
  const scheduleRefresh = useCallback(
    (expiresAtMsValue: number) => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
      }
      const bufferMs = SIGNED_URL_REFRESH_BUFFER_SECONDS * 1000;
      const delay = Math.max(
        expiresAtMsValue - Date.now() - bufferMs,
        1000,
      );
      refreshTimeoutRef.current = setTimeout(() => {
        fetchSignedUrl();
      }, delay);
    },
    [fetchSignedUrl],
  );

  /** Fetch the initial signed URL on mount. */
  useEffect(() => {
    fetchSignedUrl();

    return () => {
      if (refreshTimeoutRef.current) {
        clearTimeout(refreshTimeoutRef.current);
        refreshTimeoutRef.current = null;
      }
    };
  }, [fetchSignedUrl]);

  /** Send progress to the backend. */
  const syncProgress = useCallback(
    async (video: HTMLVideoElement) => {
      if (isSyncing.current || !video.duration) return;
      isSyncing.current = true;

      const watchPercentage = (video.currentTime / video.duration) * 100;
      const lastPositionSecs = Math.round(video.currentTime);

      try {
        const res = await fetch(`${API_URL}/progress/${courseId}/${lessonId}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            watchPercentage,
            lastPositionSeconds: lastPositionSecs,
          }),
        });

        if (res.ok) {
          const data = await res.json();
          if (data.completed && !hasCalledComplete.current) {
            hasCalledComplete.current = true;
            onLessonComplete?.();
          }
        }
      } catch {
        // Non-fatal: progress sync failures should not interrupt playback
      } finally {
        isSyncing.current = false;
      }
    },
    [courseId, lessonId, token, onLessonComplete],
  );

  /** Resume from last position once metadata is available. */
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (lastPositionSeconds > 0 && lastPositionSeconds < video.duration - 2) {
      video.currentTime = lastPositionSeconds;
    }
    setIsLoaded(true);
  }, [lastPositionSeconds]);

  /** Throttled timeupdate handler — syncs every SYNC_INTERVAL_SECONDS. */
  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.currentTime - lastSyncedAt.current >= SYNC_INTERVAL_SECONDS) {
      lastSyncedAt.current = video.currentTime;
      syncProgress(video);
    }
  }, [syncProgress]);

  /** Sync on pause. */
  const handlePause = useCallback(() => {
    const video = videoRef.current;
    if (video) syncProgress(video);
  }, [syncProgress]);

  /** Sync on end (100% watch). */
  const handleEnded = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    // Force 100% on ended
    isSyncing.current = false;
    syncProgress(video);
  }, [syncProgress]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.addEventListener("loadedmetadata", handleLoadedMetadata);
    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("pause", handlePause);
    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("loadedmetadata", handleLoadedMetadata);
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("pause", handlePause);
      video.removeEventListener("ended", handleEnded);
    };
  }, [handleLoadedMetadata, handleTimeUpdate, handlePause, handleEnded]);

  return (
    <div className="relative bg-text-primary rounded-[2px] overflow-hidden aspect-video border border-border-strong shadow-sharp">
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-text-primary/95 z-10 text-bg-primary">
          <p className="text-sm font-medium">
            Video unavailable — please refresh the page.
          </p>
        </div>
      )}
      {!isLoaded && !error && signedUrl ? (
        <div className="absolute inset-0 flex items-center justify-center bg-text-primary/95 z-10">
          <div
            className="animate-spin h-10 w-10 rounded-full border-4 border-bg-primary/20 border-t-bg-primary"
            aria-label="Loading video"
          />
        </div>
      ) : null}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      {signedUrl && (
        <video
          ref={videoRef}
          src={signedUrl}
          controls
          controlsList="nodownload"
          className="w-full h-full"
          playsInline
          preload="metadata"
          aria-label="Course video player"
        />
      )}
    </div>
  );
}
