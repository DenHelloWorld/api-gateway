interface TimestampLike {
  seconds: number;
  nanos: number;
}

export function fromTimestamp(timestamp: TimestampLike | Date | undefined): string | undefined {
  if (!timestamp) {
    return undefined;
  }
  if (timestamp instanceof Date) {
    return timestamp.toISOString();
  }
  const millis = timestamp.seconds * 1000 + timestamp.nanos / 1e6;
  return new Date(millis).toISOString();
}
