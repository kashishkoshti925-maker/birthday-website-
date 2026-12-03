/** Session singleton so mobile / StrictMode does not tear down the YouTube player mid-gesture. */

const STORE_KEY = "__birthdayYoutubePlayer";
const VIDEO_KEY = "__birthdayYoutubeVideoId";

export function getStoredYoutubePlayer() {
  if (typeof window === "undefined") return null;
  return window[STORE_KEY] ?? null;
}

export function getStoredYoutubeVideoId() {
  if (typeof window === "undefined") return null;
  return window[VIDEO_KEY] ?? null;
}

export function setStoredYoutubePlayer(player, videoId) {
  if (typeof window === "undefined") return;
  window[STORE_KEY] = player;
  window[VIDEO_KEY] = videoId;
}

export function clearStoredYoutubePlayer() {
  if (typeof window === "undefined") return;
  window[STORE_KEY] = null;
  window[VIDEO_KEY] = null;
}