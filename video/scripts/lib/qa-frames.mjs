// Validate the entire request before bundling or writing any stills.
export const selectQaFrames = (frames, durationInFrames) => {
  if (!Number.isSafeInteger(durationInFrames) || durationInFrames <= 0) {
    throw new Error("Expected a positive whole number of frames");
  }
  const requested =
    frames === undefined
      ? [0, Math.floor(durationInFrames / 2), durationInFrames - 1]
      : frames.split(",").map((token) => {
          const frame = Number(token);
          if (
            !token.trim() ||
            !Number.isSafeInteger(frame) ||
            frame < 0 ||
            frame >= durationInFrames
          ) {
            throw new Error(`Invalid QA frame: "${token}"`);
          }
          return frame;
        });
  return [...new Set(requested)];
};
