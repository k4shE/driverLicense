import type { CustomerRecord } from "@/lib/customer";

type MockCustomer = CustomerRecord & {
  customerId: number;
  entityType: "INDIVIDUAL";
  entityId: number;
  lastServicedDate: string | null;
  additionInfo: string | null;
  isForceSkip: boolean;
  person: {
    firstName: string;
    lastName: string | null;
    birthDate: string | null;
    gender: string | null;
    nationalIdentityNumber: string;
    issuedCountry: string;
    address: string | null;
    phoneNumber: string | null;
    registerNumber: string | null;
    driverLicenseNumber: string | null;
  };
};

const mockCustomers: MockCustomer[] = [
  {
    customerId: 1001,
    entityType: "INDIVIDUAL",
    entityId: 501,
    lastServicedDate: "2026-03-15T00:00:00",
    additionInfo: "Priority customer",
    isForceSkip: false,
    person: {
      firstName: "Bat",
      lastName: "Erdene",
      birthDate: "1994-06-12T00:00:00",
      gender: "M",
      nationalIdentityNumber: "AA12345678",
      issuedCountry: "MN",
      address: "Ulaanbaatar, Sukhbaatar District",
      phoneNumber: "99112233",
      registerNumber: "УБ94061211",
      driverLicenseNumber: "DL-778899",
    },
  },
  {
    customerId: 1002,
    entityType: "INDIVIDUAL",
    entityId: 502,
    lastServicedDate: "2026-02-01T00:00:00",
    additionInfo: "Manual review required",
    isForceSkip: true,
    person: {
      firstName: "Sarnai",
      lastName: "Bold",
      birthDate: "1988-11-03T00:00:00",
      gender: "F",
      nationalIdentityNumber: "BB87654321",
      issuedCountry: "MN",
      address: "Darkhan",
      phoneNumber: "88119922",
      registerNumber: "ДА88110344",
      driverLicenseNumber: "DL-112233",
    },
  },
  {
    customerId: 1003,
    entityType: "INDIVIDUAL",
    entityId: 503,
    lastServicedDate: null,
    additionInfo: null,
    isForceSkip: false,
    person: {
      firstName: "Temuulen",
      lastName: "Otgon",
      birthDate: "2000-01-20T00:00:00",
      gender: "M",
      nationalIdentityNumber: "CC99887766",
      issuedCountry: "MN",
      address: "Erdenet",
      phoneNumber: "95101010",
      registerNumber: "ОР00012055",
      driverLicenseNumber: "DL-445566",
    },
  },
];

function normalize(value: string) {
  return value.trim().toLowerCase();
}

function matchesQuery(customer: MockCustomer, query: string) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return true;
  }

  const haystacks = [
    String(customer.customerId),
    customer.person.nationalIdentityNumber,
    customer.person.registerNumber ?? "",
    customer.person.phoneNumber ?? "",
    customer.person.driverLicenseNumber ?? "",
  ];

  return haystacks.some((value) => normalize(value).includes(normalizedQuery));
}

export function listMockCustomers(query: string) {
  return mockCustomers.filter((customer) => matchesQuery(customer, query));
}

export function getMockCustomerById(id: string) {
  return (
    mockCustomers.find((customer) => String(customer.customerId) === id) ?? null
  );
}

export function updateMockCustomerIsForceSkip(id: string, isForceSkip: boolean) {
  const customer = getMockCustomerById(id);

  if (!customer) {
    return null;
  }

  customer.isForceSkip = isForceSkip;
  return customer;
}

export function updateMockCustomer(
  id: string,
  payload: Pick<MockCustomer, "isForceSkip" | "additionInfo" | "lastServicedDate">
) {
  const customer = getMockCustomerById(id);

  if (!customer) {
    return null;
  }

  customer.isForceSkip = payload.isForceSkip;
  customer.additionInfo = payload.additionInfo;
  customer.lastServicedDate = payload.lastServicedDate;

  return customer;
}
