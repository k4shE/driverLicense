export type CustomerPerson = {
  firstName?: string;
  first_name?: string;
  lastName?: string | null;
  last_name?: string | null;
  birthDate?: string | null;
  birth_date?: string | null;
  gender?: string | null;
  nationalIdentityNumber?: string;
  national_identity_number?: string;
  issuedCountry?: string;
  issued_country?: string;
  address?: string | null;
  phoneNumber?: string | null;
  phone_number?: string | null;
  registerNumber?: string | null;
  register_number?: string | null;
  driverLicenseNumber?: string | null;
  driver_license_number?: string | null;
};

type CustomerParty = Record<string, unknown>;

export type CustomerRecord = {
  customerId?: string | number;
  customer_id?: string | number;
  entityType?: string;
  entity_type?: string;
  entityId?: string | number;
  entity_id?: string | number;
  lastServicedDate?: string | null;
  last_service_date?: string | null;
  additionInfo?: string | null;
  addition_info?: string | null;
  isForceSkip?: boolean | number | string | null;
  is_force_skip?: boolean | number | string | null;
  person?: CustomerPerson | null;
  legalEntity?: CustomerParty | null;
  legal_entity?: CustomerParty | null;
};

export type CustomerMutationPayload = {
  customerId?: string | number;
  entityType: string;
  entityId: string | number;
  lastServicedDate?: string | null;
  additionInfo?: string | null;
  isForceSkip: boolean;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export function getCustomerRecord(data: unknown): CustomerRecord | null {
  if (isObject(data) && isObject(data.data)) {
    return data.data as CustomerRecord;
  }

  return isObject(data) ? (data as CustomerRecord) : null;
}

export function getCustomerList(data: unknown): CustomerRecord[] {
  if (Array.isArray(data)) {
    return data.filter(isObject) as CustomerRecord[];
  }

  if (isObject(data) && Array.isArray(data.data)) {
    return data.data.filter(isObject) as CustomerRecord[];
  }

  return [];
}

export function getCustomerId(customer: CustomerRecord) {
  return customer.customerId ?? customer.customer_id;
}

export function getCustomerEntityType(customer: CustomerRecord) {
  return customer.entityType ?? customer.entity_type ?? "";
}

export function getCustomerEntityId(customer: CustomerRecord) {
  return customer.entityId ?? customer.entity_id ?? "";
}

export function getCustomerLastServicedDate(customer: CustomerRecord) {
  return customer.lastServicedDate ?? customer.last_service_date ?? null;
}

export function getCustomerAdditionInfo(customer: CustomerRecord) {
  return customer.additionInfo ?? customer.addition_info ?? null;
}

export function normalizeIsForceSkip(value: CustomerRecord["isForceSkip"]) {
  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "number") {
    return value === 1;
  }

  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    return normalized === "1" || normalized === "true" || normalized === "yes";
  }

  return false;
}

export function getCustomerIsForceSkip(customer: CustomerRecord) {
  return normalizeIsForceSkip(customer.isForceSkip ?? customer.is_force_skip);
}

export function getCustomerPerson(customer: CustomerRecord) {
  return isObject(customer.person) ? (customer.person as CustomerPerson) : null;
}

export function getCustomerPersonNationalIdentityNumber(person: CustomerPerson) {
  return person.nationalIdentityNumber ?? person.national_identity_number ?? "";
}

export function getCustomerPersonIssuedCountry(person: CustomerPerson) {
  return person.issuedCountry ?? person.issued_country ?? "";
}

export function getCustomerPersonPhoneNumber(person: CustomerPerson) {
  return person.phoneNumber ?? person.phone_number ?? "";
}

export function getCustomerPersonRegisterNumber(person: CustomerPerson) {
  return person.registerNumber ?? person.register_number ?? "";
}

export function getCustomerPersonDriverLicenseNumber(person: CustomerPerson) {
  return person.driverLicenseNumber ?? person.driver_license_number ?? "";
}

function getPersonName(person: CustomerPerson | null | undefined) {
  if (!person) {
    return "";
  }

  const firstName = readString(person.firstName ?? person.first_name);
  const lastName = readString(person.lastName ?? person.last_name);
  return `${lastName} ${firstName}`.trim();
}

function getPartyName(party: CustomerParty | null | undefined) {
  if (!party) {
    return "";
  }

  const firstName = readString(party.firstName);
  const lastName = readString(party.lastName);
  const fullName = `${lastName} ${firstName}`.trim();

  if (fullName) {
    return fullName;
  }

  return (
    readString(party.name) ||
    readString(party.companyName) ||
    readString(party.registerName) ||
    ""
  );
}

export function getCustomerDisplayName(customer: CustomerRecord) {
  return (
    getPersonName(getCustomerPerson(customer)) ||
    getPartyName(customer.legalEntity ?? customer.legal_entity) ||
    `Customer #${getCustomerId(customer) ?? "Unknown"}`
  );
}

export function getCustomerParty(customer: CustomerRecord) {
  if (isObject(customer.person)) {
    return customer.person;
  }

  if (isObject(customer.legalEntity)) {
    return customer.legalEntity;
  }

  if (isObject(customer.legal_entity)) {
    return customer.legal_entity;
  }

  return null;
}
