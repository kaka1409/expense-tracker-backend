function isEmail(email: string): boolean {
  const regex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return regex.test(String(email).toLowerCase());
}

function isRequired(value: string | null | undefined): boolean {
  return !!value;
}

function minLength(value: string, length: number): boolean {
  return value.trim().length >= length;
}

function maxLength(value: string, length: number): boolean {
  return value.trim().length <= length;
}

function isSpecialChars(value: string): boolean {
  const regex = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
  return regex.test(value);
}

function isUpperCase(value: string): boolean {
  const regex = /[A-Z]/;
  return regex.test(value);
}

function match(value: string, match: string): boolean {
  return value.trim() === match.trim();
}

export {
  isEmail, isRequired, minLength, maxLength,
  match, isSpecialChars, isUpperCase
};
