function PersonalInformation({
  firstName,
  lastName,
  middleName,
  address,
  birthdate,
}) {
  return (
    <div>
      <h2>Personal Information</h2>
      <p><strong>First Name:</strong> {firstName}</p>
      <p><strong>Middle Name:</strong> {middleName}</p>
      <p><strong>Last Name:</strong> {lastName}</p>
      <p><strong>Address:</strong> {address}</p>
      <p><strong>Birthdate:</strong> {birthdate}</p>
    </div>
  );
}

export default PersonalInformation;
