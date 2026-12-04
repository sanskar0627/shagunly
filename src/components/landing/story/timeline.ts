export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export const SCENES = [
  { from: 0, to: 0.2, caption: "Pick the ceremony", hi: "समारोह चुनें" },
  { from: 0.2, to: 0.4, caption: "Share in the family group", hi: "परिवार के ग्रुप में भेजें" },
  { from: 0.4, to: 0.6, caption: "Guests RSVP in a tap", hi: "मेहमान एक टैप में जवाब दें" },
  { from: 0.6, to: 0.8, caption: "Shagun, straight to your UPI", hi: "शगुन सीधे आपके UPI में" },
  { from: 0.8, to: 1.01, caption: "Every rupee, remembered", hi: "हर शगुन का हिसाब" },
] as const;

export function sceneOpacity(p: number, from: number, to: number, fade = 0.025) {
  const fadeIn = from <= 0 ? 1 : seg(p, from - fade, from + fade);
  const fadeOut = to >= 1 ? 1 : 1 - seg(p, to - fade, to + fade);
  return Math.min(fadeIn, fadeOut);
}
