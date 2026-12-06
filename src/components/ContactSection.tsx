import { FormEvent, useRef, useState } from "react";
import { Locale, TranslationContent } from "../i18n/translations";
import { initAppCheck, savePropertyInquiry } from "../lib/firebase";
import { ArrowIcon, CheckIcon } from "./Icons";

interface ContactSectionProps {
  locale: Locale;
  contact: TranslationContent["contact"];
}

interface FieldErrors {
  name?: string;
  contact?: string;
  units?: string;
}

const inputClassName =
  "w-full rounded-none border-0 border-b border-[#102f26]/35 bg-transparent pt-[0.55rem] pb-[0.85rem] text-[0.9rem] text-[#102f26] placeholder:text-[#102f26]/48 outline-none transition-[border-color] duration-180 ease-in-out focus:border-[#102f26]";

const labelClassName = "text-[0.7rem] font-bold uppercase tracking-[0.08em] text-[#31463e]";

const NAME_REGEX = /^(?=.*\p{L})[\p{L}\s'.-]{2,150}$/u;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_FORMAT_REGEX = /^\+?[0-9\s().-]{7,20}$/;

function isValidContactValue(value: string): boolean {
  if (EMAIL_REGEX.test(value)) {
    return true;
  }
  if (!PHONE_FORMAT_REGEX.test(value)) {
    return false;
  }
  const digits = value.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export function ContactSection({ locale, contact }: ContactSectionProps) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const mountedAtRef = useRef(Date.now());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const formData = new FormData(event.currentTarget);

    // Honeypot & minimum interaction time check to drop automated bot submissions silently
    const honeypot = String(formData.get("companyWebsite") ?? "").trim();
    const elapsedMs = Date.now() - mountedAtRef.current;
    if (honeypot.length > 0 || elapsedMs < 1500) {
      setSent(true);
      return;
    }

    const address = String(formData.get("address") ?? "").trim();
    const propertyType = String(formData.get("propertyType") ?? "").trim();
    const units = Number(formData.get("units") ?? 0);
    const livingArea = String(formData.get("livingArea") ?? "").trim();
    const netColdRent = String(formData.get("netColdRent") ?? "").trim();
    const name = String(formData.get("name") ?? "").trim();
    const contactValue = String(formData.get("contact") ?? "").trim();

    const errors: FieldErrors = {};
    if (!NAME_REGEX.test(name)) {
      errors.name = contact.form.invalidName;
    }
    if (!isValidContactValue(contactValue)) {
      errors.contact = contact.form.invalidContact;
    }
    if (!Number.isInteger(units) || units < 1 || units > 9999) {
      errors.units = contact.form.invalidUnits;
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    setSubmitError(null);

    try {
      await savePropertyInquiry({
        address,
        propertyType,
        units,
        livingArea,
        netColdRent,
        name,
        contact: contactValue,
        locale,
      });
      setSent(true);
    } catch {
      setSubmitError(contact.form.error);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="kontakt" className="relative overflow-hidden bg-[#e9c86f] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="absolute -right-40 -top-40 h-[34rem] w-[34rem] rounded-full border border-[#102f26]/10" />
      <div className="absolute -right-24 -top-24 h-[22rem] w-[22rem] rounded-full border border-[#102f26]/10" />
      <div className="mx-auto grid max-w-[1312px] gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24" data-reveal>
        <div>
          <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[#51655b]">{contact.eyebrow}</p>
          <h2 className="mt-5 max-w-[500px] font-serif text-5xl leading-[.94] tracking-[-0.045em] sm:text-7xl">
            {contact.titleLine1}
            <br /><span className="italic">{contact.titleLine2}</span>
          </h2>
          <p className="mt-6 max-w-[430px] text-base leading-7 text-[#3f5149]">{contact.description}</p>
          <div className="mt-9 border-t border-[#102f26]/25 pt-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#506058]">{contact.callLabel}</p>
            <a className="mt-2 block font-serif text-3xl transition hover:opacity-65" href="tel:+493000000000">
              +49 (0) 30 000 00 00
            </a>
            <p className="mt-2 text-xs text-[#5d675f]">{contact.callHours}</p>
          </div>
        </div>

        {sent ? (
          <div className="flex min-h-[390px] items-center justify-center border border-[#102f26]/20 bg-[#f4f1e9]/55 p-10 text-center">
            <div>
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#153a30] text-white">
                <CheckIcon />
              </span>
              <h3 className="mt-5 font-serif text-3xl">{contact.sentTitle}</h3>
              <p className="mt-2 text-sm text-[#52625b]">{contact.sentText}</p>
            </div>
          </div>
        ) : (
          <form
            className="grid gap-x-5 gap-y-6 sm:grid-cols-2"
            onFocus={() => {
              void initAppCheck().catch(() => {});
            }}
            onSubmit={handleSubmit}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0">
              <label>
                Company Website
                <input autoComplete="off" name="companyWebsite" tabIndex={-1} type="text" />
              </label>
            </div>
            <label className="flex flex-col gap-[0.6rem] sm:col-span-2">
              <span className={labelClassName}>{contact.form.addressLabel}</span>
              <input className={inputClassName} maxLength={300} name="address" placeholder={contact.form.addressPlaceholder} required />
            </label>
            <label className="flex flex-col gap-[0.6rem]">
              <span className={labelClassName}>{contact.form.typeLabel}</span>
              <select className={inputClassName} defaultValue="" name="propertyType" required>
                <option disabled value="">{contact.form.typePlaceholder}</option>
                {contact.form.typeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-[0.6rem]">
              <span className={labelClassName}>{contact.form.unitsLabel}</span>
              <input
                aria-invalid={Boolean(fieldErrors.units)}
                className={inputClassName}
                max={9999}
                min="1"
                name="units"
                onChange={() => fieldErrors.units && setFieldErrors((prev) => ({ ...prev, units: undefined }))}
                placeholder={contact.form.unitsPlaceholder}
                step={1}
                type="number"
                required
              />
              {fieldErrors.units && <span className="text-xs font-medium text-[#7f1d1d]">{fieldErrors.units}</span>}
            </label>
            <label className="flex flex-col gap-[0.6rem]">
              <span className={labelClassName}>{contact.form.areaLabel}</span>
              <input className={inputClassName} maxLength={80} name="livingArea" placeholder={contact.form.areaPlaceholder} />
            </label>
            <label className="flex flex-col gap-[0.6rem]">
              <span className={labelClassName}>{contact.form.rentLabel}</span>
              <input className={inputClassName} maxLength={80} name="netColdRent" placeholder={contact.form.rentPlaceholder} />
            </label>
            <label className="flex flex-col gap-[0.6rem]">
              <span className={labelClassName}>{contact.form.nameLabel}</span>
              <input
                aria-invalid={Boolean(fieldErrors.name)}
                className={inputClassName}
                maxLength={150}
                minLength={2}
                name="name"
                onChange={() => fieldErrors.name && setFieldErrors((prev) => ({ ...prev, name: undefined }))}
                placeholder={contact.form.namePlaceholder}
                required
              />
              {fieldErrors.name && <span className="text-xs font-medium text-[#7f1d1d]">{fieldErrors.name}</span>}
            </label>
            <label className="flex flex-col gap-[0.6rem]">
              <span className={labelClassName}>{contact.form.contactLabel}</span>
              <input
                aria-invalid={Boolean(fieldErrors.contact)}
                className={inputClassName}
                maxLength={150}
                name="contact"
                onChange={() => fieldErrors.contact && setFieldErrors((prev) => ({ ...prev, contact: undefined }))}
                placeholder={contact.form.contactPlaceholder}
                required
              />
              {fieldErrors.contact && <span className="text-xs font-medium text-[#7f1d1d]">{fieldErrors.contact}</span>}
            </label>
            <div className="sm:col-span-2">
              {submitError && (
                <p className="mb-4 text-sm font-medium text-[#7f1d1d]" role="alert">
                  {submitError}
                </p>
              )}
              <button
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#153a30] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#0d2c24] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                disabled={submitting}
                type="submit"
              >
                {submitting ? contact.form.submitting : contact.form.submit}
                <ArrowIcon />
              </button>
              <p className="mt-4 text-xs text-[#576158]">{contact.form.privacy}</p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
