export const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
export const isWholeNumber = (value: string | number, minimum = 0) => Number.isInteger(Number(value)) && Number(value) >= minimum;
export const isValidIndianPhone = (value: string) => /^[6-9]\d{9}$/.test(value.replace(/\D/g, '').slice(-10));
