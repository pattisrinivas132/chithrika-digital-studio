import { enquiryServiceOptions } from "@/data/services";

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  location: string;
  message: string;
  /** Honeypot. Real people never fill this in. */
  website: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

const phonePattern = /^\+?\d{10,13}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const datePattern = /^(\d{4})-(\d{2})-(\d{2})$/;

function isCalendarDate(value: string): boolean {
  const match = datePattern.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (month < 1 || month > 12 || day < 1) return false;
  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, leapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= daysInMonth[month - 1];
}

export function validateEnquiry(input: EnquiryInput): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const name = input.name.trim();
  const phone = input.phone.replace(/[\s-]/g, "");
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) errors.name = "Please enter your full name.";
  else if (name.length > 100) errors.name = "Please keep your name under 100 characters.";

  if (!phonePattern.test(phone)) errors.phone = "Please enter a valid phone number, for example 98765 43210.";

  if (email && !emailPattern.test(email)) errors.email = "Please enter a valid email address, or leave this blank.";

  if (!enquiryServiceOptions.some((o) => o.value === input.service)) errors.service = "Please choose a service.";

  if (input.date && !isCalendarDate(input.date)) errors.date = "Please choose a valid date, or leave this blank.";

  if (input.location.trim().length > 120) errors.location = "Please keep the location under 120 characters.";

  if (message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  else if (message.length > 2000) errors.message = "Please keep your message under 2000 characters.";

  return errors;
}
