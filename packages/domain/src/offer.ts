export type OfferVersion = Readonly<{
  id: string;
  offerId: string;
  version: number;
  serviceFamily: string;
  name: string;
  problemSolved: string;
  sectors: readonly string[];
  regions: readonly string[];
  requiredChannel: string | null;
  integrations: readonly string[];
  exclusions: readonly Readonly<{ id: string; description: string }>[];
  priceRange?: Readonly<{
    minMinor: number;
    maxMinor: number;
    currency: string;
  }>;
}>;

export const appointmentIntakeFamily = "appointment-intake";

export function createOfferVersion(input: OfferVersion): OfferVersion {
  const {
    id,
    offerId,
    version,
    serviceFamily,
    name,
    problemSolved,
    priceRange,
  } = input;
  if (
    [id, offerId, name, problemSolved].some((value) => !value.trim()) ||
    !Number.isSafeInteger(version) ||
    version < 1
  ) {
    throw new RangeError(
      "An offer version needs an identity, name and problem.",
    );
  }

  const ids = [
    serviceFamily,
    ...input.sectors,
    ...input.regions,
    ...input.integrations,
    ...input.exclusions.map((exclusion) => exclusion.id),
  ];
  if (input.requiredChannel !== null) ids.push(input.requiredChannel);
  if (ids.some((value) => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value))) {
    throw new RangeError("Use normalized keys for offer conditions.");
  }
  if (
    serviceFamily === appointmentIntakeFamily &&
    (!input.requiredChannel || !input.sectors.length || !input.regions.length)
  ) {
    throw new RangeError(
      "Appointment intake needs a sector, region and channel.",
    );
  }
  if (
    new Set(input.exclusions.map(({ id }) => id)).size !==
      input.exclusions.length ||
    input.exclusions.some(({ description }) => !description.trim())
  ) {
    throw new RangeError("Offer exclusions need unique keys and descriptions.");
  }
  if (
    priceRange &&
    (!Number.isSafeInteger(priceRange.minMinor) ||
      !Number.isSafeInteger(priceRange.maxMinor) ||
      priceRange.minMinor < 0 ||
      priceRange.maxMinor < priceRange.minMinor ||
      !/^[A-Z]{3}$/.test(priceRange.currency))
  ) {
    throw new RangeError("Invalid offer price range.");
  }

  return Object.freeze({
    ...input,
    sectors: Object.freeze([...input.sectors]),
    regions: Object.freeze([...input.regions]),
    integrations: Object.freeze([...input.integrations]),
    exclusions: Object.freeze(
      input.exclusions.map((exclusion) => Object.freeze({ ...exclusion })),
    ),
    ...(priceRange && { priceRange: Object.freeze({ ...priceRange }) }),
  });
}
