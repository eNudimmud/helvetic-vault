import { describe, expect, it } from 'vitest';
import { CONTACT, ENGINE, FORM, FOUNDER, PRICING, SITE, SOCIAL } from '../src/site.config';

describe('SITE', () => {
  it('serves the default language from the declared list', () => {
    expect(SITE.langs).toContain(SITE.defaultLang);
  });

  it('declares distinct two-letter language codes', () => {
    expect(new Set(SITE.langs).size).toBe(SITE.langs.length);
    for (const lang of SITE.langs) expect(lang).toMatch(/^[a-z]{2}$/);
  });

  it('uses an https origin without a trailing slash', () => {
    expect(SITE.origin).toMatch(/^https:\/\//);
    expect(SITE.origin.endsWith('/')).toBe(false);
    expect(() => new URL(SITE.origin)).not.toThrow();
  });

  it('names the brand', () => {
    expect(SITE.name.trim().length).toBeGreaterThan(0);
  });
});

describe('FOUNDER', () => {
  it('fills the fields the Swiss impressum requires', () => {
    expect(FOUNDER.fullName.trim().length).toBeGreaterThan(0);
    expect(FOUNDER.legalName.trim().length).toBeGreaterThan(0);
    expect(FOUNDER.address.trim().length).toBeGreaterThan(0);
  });

  it('keeps initials short and consistent with the name', () => {
    expect(FOUNDER.initials).toMatch(/^[A-Z]{1,3}$/);
    expect(FOUNDER.fullName.startsWith(FOUNDER.initials[0])).toBe(true);
  });

  it('leaves IDE and VAT either empty or in Swiss format', () => {
    if (FOUNDER.ide) expect(FOUNDER.ide).toMatch(/^CHE-\d{3}\.\d{3}\.\d{3}$/);
    if (FOUNDER.vat) expect(FOUNDER.vat).toMatch(/^CHE-\d{3}\.\d{3}\.\d{3} (MWST|TVA|IVA)$/);
  });

  it('orders the farm years plausibly', () => {
    const organic = Number(FOUNDER.organicSince);
    const gardener = Number(FOUNDER.gardenerSince);
    expect(Number.isInteger(organic)).toBe(true);
    expect(Number.isInteger(gardener)).toBe(true);
    expect(organic).toBeLessThanOrEqual(gardener);
    expect(gardener).toBeLessThanOrEqual(new Date().getFullYear());
  });
});

describe('CONTACT / FORM', () => {
  it('exposes a usable e-mail address', () => {
    expect(CONTACT.email).toMatch(/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/);
  });

  it('keeps the phone empty or in international format', () => {
    if (CONTACT.phone) expect(CONTACT.phone).toMatch(/^\+[\d\s]{8,}$/);
  });

  it('keeps optional urls empty or absolute', () => {
    for (const url of [CONTACT.bookingUrl, FORM.endpoint]) {
      if (url) expect(url).toMatch(/^https:\/\//);
    }
  });

  it('announces a response time', () => {
    expect(CONTACT.responseTime.trim().length).toBeGreaterThan(0);
  });
});

describe('PRICING', () => {
  it('uses a three-letter currency code', () => {
    expect(PRICING.currency).toMatch(/^[A-Z]{3}$/);
  });

  it('orders the pack bounds', () => {
    expect(PRICING.packMin).toBeLessThanOrEqual(PRICING.packMid);
    expect(PRICING.packMid).toBeLessThanOrEqual(PRICING.packMax);
  });

  it('keeps every amount a non-negative finite number', () => {
    const amounts = [
      PRICING.diagnostic,
      PRICING.packMin,
      PRICING.packMid,
      PRICING.packMax,
      PRICING.retainerFrom,
    ];
    for (const amount of amounts) {
      expect(Number.isFinite(amount)).toBe(true);
      expect(amount).toBeGreaterThanOrEqual(0);
    }
  });

  it('expresses the deposit as a percentage', () => {
    expect(PRICING.deposit).toBeGreaterThan(0);
    expect(PRICING.deposit).toBeLessThanOrEqual(100);
  });

  it('caps overruns above the estimate itself', () => {
    expect(PRICING.overrunCap).toBeGreaterThan(100);
  });
});

describe('SOCIAL / ENGINE', () => {
  it('keeps social links empty or absolute https urls', () => {
    for (const url of Object.values(SOCIAL)) {
      if (url) {
        expect(url).toMatch(/^https:\/\//);
        expect(() => new URL(url)).not.toThrow();
      }
    }
  });

  it('points to the public engine repository and its licence', () => {
    expect(ENGINE.repo).toMatch(/^https:\/\/github\.com\/[^/]+\/[^/]+$/);
    expect(ENGINE.license.trim().length).toBeGreaterThan(0);
  });
});
