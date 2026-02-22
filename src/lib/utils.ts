import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { v4 as uuidv4 } from "uuid";

export function generateId(): string {
  return uuidv4();
}

export function cn(...input: ClassValue[]) {
  return twMerge(clsx(input));
}
