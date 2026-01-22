function EducationalBackground({
  elementary,
  elementaryYear,
  juniorHigh,
  juniorHighYear,
  seniorHigh,
  seniorHighYear,
  college,
  collegeYear,
}) {
  return (
    <div>
      <h2>Educational Background</h2>

      <p><strong>Elementary:</strong> {elementary} ({elementaryYear})</p>
      <p><strong>Junior High:</strong> {juniorHigh} ({juniorHighYear})</p>
      <p><strong>Senior High:</strong> {seniorHigh} ({seniorHighYear})</p>
      <p><strong>College:</strong> {college} ({collegeYear})</p>
    </div>
  );
}

export default EducationalBackground;
