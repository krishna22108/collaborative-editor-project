export const validateFormData = (email, password) => {
  console.log(`inside validateFormData : ${email} , ${password}`);

  if (email === "" && password === "")
    return "Please enter email Id and password for login";

  const emailPattern = /^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/;
  const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/; // Pooja@123

  const isValidEmail = emailPattern.test(email);
  const isValidPassword = passwordPattern.test(password);

  if (!isValidEmail) return "Please enter a valid email address.";
  if (!isValidPassword) return "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, and a number.";
  return null;
};
