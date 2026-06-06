import { useState } from 'react';

function PetForm({ pet, onSavePet }) {
  const [formData, setFormData] = useState(pet);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSavePet({
      name: formData.name.trim(),
      type: formData.type.trim(),
      age: formData.age.trim(),
    });
  }

  return (
    <section className="panel" id="pet-profile" aria-labelledby="pet-title">
      <p className="section-label">Pet profile</p>
      <h2 className="section-title" id="pet-title">Pet details</h2>

      <form className="pet-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field__label">Name</span>
          <input
            className="field__control"
            name="name"
            type="text"
            placeholder="Milo"
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span className="field__label">Type</span>
          <input
            className="field__control"
            name="type"
            type="text"
            placeholder="Dog, cat, rabbit..."
            value={formData.type}
            onChange={handleChange}
          />
        </label>

        <label className="field">
          <span className="field__label">Age</span>
          <input
            className="field__control"
            name="age"
            type="text"
            placeholder="3 years"
            value={formData.age}
            onChange={handleChange}
          />
        </label>

        <button className="button" type="submit">Save profile</button>
      </form>
    </section>
  );
}

export default PetForm;
