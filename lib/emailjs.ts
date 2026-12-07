import emailjs from "@emailjs/browser";

type Template = "default" | "franchise";

const config = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
  templates: {
    default: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
    franchise:
      process.env.NEXT_PUBLIC_EMAILJS_FRANCHISE_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  },
};

/** Sends a form submission through EmailJS. Throws if it fails or isn't configured. */
export async function sendEmail(
  template: Template,
  params: Record<string, string>,
): Promise<void> {
  const templateId = config.templates[template];
  if (!config.serviceId || !config.publicKey || !templateId) {
    throw new Error("EmailJS is not configured. Check the NEXT_PUBLIC_EMAILJS_* variables.");
  }
  await emailjs.send(config.serviceId, templateId, params, {
    publicKey: config.publicKey,
  });
}

export const indianPhoneRegex = /^[6-9]\d{9}$/;
