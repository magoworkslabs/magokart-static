export const SECURITY_CONFIG = {
  allowedProtocols: ['https:', 'http:', 'mailto:'] as readonly string[],
  emailRegex: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  limits: {
    nameMin: 2,
    nameMax: 80,
    emailMax: 120,
    messageMin: 10,
    messageMax: 1000,
    businessTypeMax: 60,
  },
  errorMessages: {
    nameRequired: 'Please enter your name.',
    nameLength: 'Name must be between 2 and 80 characters.',
    emailRequired: 'Please enter a valid work email address.',
    businessRequired: 'Please select your business type.',
    messageRequired: 'Please tell us a little about your project.',
    messageLength: 'Message must be between 10 and 1,000 characters.',
    genericError: 'Something went wrong. Please try again safely.',
  },
} as const;
