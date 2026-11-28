export function registrationRate(
  registrations: number,
  reach: number
): number {
  if (reach === 0) return 0;

  return (registrations / reach) * 100;
}

export function attendanceRate(
  admittedAttendees: number,
  registrations: number
): number {
  if (registrations === 0) return 0;

  return (admittedAttendees / registrations) * 100;
}

export function costPerRegistration(
  spend: number,
  registrations: number
): number {
  if (registrations === 0) return 0;

  return spend / registrations;
}

export function costPerAttendee(
  spend: number,
  admittedAttendees: number
): number {
  if (admittedAttendees === 0) return 0;

  return spend / admittedAttendees;
}

export function budgetUtilization(
  spend: number,
  budget: number
): number {
  if (budget === 0) return 0;

  return (spend / budget) * 100;
}

export function targetGap(
  targetAttendees: number,
  admittedAttendees: number
): number {
  return targetAttendees - admittedAttendees;
}