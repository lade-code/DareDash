export function calculateWheelRotation(
  currentRotation,
  selectedIndex,
  categoryCount = 8
) {
  const segmentAngle = 360 / categoryCount;

  // Find the centre of the selected category.
  const selectedCenter = selectedIndex * segmentAngle + segmentAngle / 2;

  // Normalize the current wheel position.
  const currentAngle = ((currentRotation % 360) + 360) % 360;

  // Calculate the rotation needed to align the selected category
  // with the pointer at the top of the wheel.
  const targetAngle =
    (360 - selectedCenter - currentAngle + 360) % 360;

  // Add five complete rotations.
  return currentRotation + (360 * 5) + targetAngle;
}