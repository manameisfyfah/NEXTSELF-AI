export function requiredGpa(currentGpa, completedCredits, targetGpa, nextCredits) {
  const values = [currentGpa, completedCredits, targetGpa, nextCredits];
  if (!values.every(Number.isFinite) || currentGpa < 0 || currentGpa > 4 || targetGpa < 0 || targetGpa > 4 || completedCredits <= 0 || nextCredits <= 0 || !Number.isInteger(completedCredits) || !Number.isInteger(nextCredits)) {
    throw new Error('กรอก GPA ระหว่าง 0–4 และหน่วยกิตเป็นจำนวนเต็มที่มากกว่า 0');
  }
  return (targetGpa * (completedCredits + nextCredits) - currentGpa * completedCredits) / nextCredits;
}
