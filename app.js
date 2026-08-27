const firstNameInput = document.getElementById("first-name");
const lastNameInput = document.getElementById("last-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const form = document.getElementById("form");

const fields = [
  { input: firstNameInput, validate: (v) => v.trim() !== "" },
  { input: lastNameInput, validate: (v) => v.trim() !== "" },
  {
    input: emailInput,
    validate: (v) => v.trim() !== "" && validateEmail(v),
  },
  { input: passwordInput, validate: (v) => v.trim() !== "" },
];

const validateEmail = (email) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.toLowerCase());

const setErrorState = (input, hasError) => {
  input.parentElement.classList.toggle("form__group--error", hasError);
};

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let errorCount = 0;

  fields.forEach(({ input, validate }) => {
    const isValid = validate(input.value);
    setErrorState(input, !isValid);
    if (!isValid) errorCount++;
  });

  if (errorCount === 0) {
    alert("Form sent!");
    form.reset();
  }
});
