const form = document.querySelector("form");
const inputs = document.querySelectorAll("input");
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let formIsValid = true;
  
  inputs.forEach((input) => {
    checkValidation(input);
    if (input.classList.contains("invalid")) {
      formIsValid = false;
    }
  });

  if (formIsValid) {
    completeStatus();
  }
});

inputs.forEach((input) => {
  input.addEventListener("input", (e) => {
    const p = document.querySelector(`.${input.name}`);
    p.textContent = e.target.value.toUpperCase();
  });
});

// focused input

// form validation
const checkValidation = (input) => {
  if (input.name === "month" || input.name === "year") {
    const month = document.querySelector(`input[name="month"]`).value;
    const year = document.querySelector(`input[name="year"]`).value;
    const errorDate = document.querySelector(".error.month.year");

    if (!month || !year) {
      errorDate.textContent = "Can't be blank";
      errorDate.classList.add("invalid");
      input.classList.add("invalid");
    } else if (
      month < 1 ||
      month > 12 ||
      !/^[0-9]{2}$/.test(month) ||
      !/^[0-9]{2}$/.test(year)
    ) {
      errorDate.textContent = "Wrong format, numbers only";
    } else {
      errorDate.classList.remove("invalid");
      input.classList.remove("invalid");
    }
    return;
  }
  const error = document.querySelector(`.error.${input.name}`);
  error.classList.add("invalid");
  input.classList.add("invalid");
  if (!input.value) {
    error.textContent = "Can't be blank";
  } else if (
    input.name === "cardNumber" &&
    !/^[0-9]{4}\s[0-9]{4}\s[0-9]{4}\s[0-9]{4}$/.test(input.value)
  ) {
    error.textContent = "Wrong format, numbers only";
  } else if (input.name === "cvcErr" && !/^[0-9]{3}$/.test(input.value)) {
    error.textContent = "Wrong format, numbers only";
  } else {
    error.classList.remove("invalid");
    input.classList.remove("invalid");
  }
   return;
};
//
const completeStatus = () => {
//   form.textContent = ``;
  const completed = `
        <div class="completed-state">
          <img src="./images/icon-complete.svg" alt="icon-complete" />
          <h2 class="thank-you">THANK YOU!</h2>
          <p class="message">We've added your card details</p>
          <button class="confirm-btn">Continue</button>
          </div>
        `;
  form.outerHTML = completed;
  const continueBtn = document.querySelector(".confirm-btn");
  continueBtn.addEventListener("click", () => location.reload());
};
