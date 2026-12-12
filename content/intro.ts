/** The entrance: what Laavanya says when she opens the door, and the prompts around it. */
export const intro = {
  greeting: "Hi! I'm Laavanya Negi. Make yourself at home.",
  /** the part of the greeting set in the pixel font (the rest is the standard font) */
  greetingName: "Laavanya Negi",
  knock: "knock knock",
  /** what screen readers and voice control call the knock button: it must start with the visible words above,
   * so someone saying "click knock knock" reaches it */
  knockLabel: "knock knock: knock on the door to come in",
  knockLabelLoading: "knock knock: the room is loading",
  /** shown if the room takes over 10 seconds to load, so nobody is stuck at the door */
  slow: "Taking a while? Come straight in",
};
