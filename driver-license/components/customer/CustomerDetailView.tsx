import { ArrowLeft } from "lucide-react";
import {
  type CustomerRecord,
  getCustomerAdditionInfo,
  getCustomerDisplayName,
  getCustomerEntityId,
  getCustomerEntityType,
  getCustomerId,
  getCustomerLastServicedDate,
  getCustomerParty,
  getCustomerPerson,
} from "@/lib/customer";
import { formatDisplayValue } from "@/lib/utils";
import { Button } from "@/components/common/Button";
import { StatusSwitch } from "@/components/customer/StatusSwitch";

type CustomerDetailViewProps = {
  customer: CustomerRecord;
  isForceSkip: boolean;
  isSaving: boolean;
  onToggleStatus: () => void;
  onSave: () => void;
};

export function CustomerDetailView({
  customer,
  isForceSkip,
  isSaving,
  onToggleStatus,
  onSave,
}: CustomerDetailViewProps) {
  const party = getCustomerParty(customer);
  const person = getCustomerPerson(customer);

  return (
    <div className="space-y-6">
      <div className="sticky top-4 z-30">
        <div className="space-y-4 rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-lg shadow-zinc-950/5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button
              href="/customers"
              size="md-tight"
              className="w-fit"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Буцах
            </Button>

            <Button
              type="button"
              onClick={onSave}
              disabled={isSaving}
              size="md-tight"
              className="w-fit min-w-[8.5rem]"
            >
              {isSaving ? "Хадгалж байна..." : "Хадгалах"}
            </Button>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h2 className="text-2xl font-semibold tracking-tight">
                {getCustomerDisplayName(customer)}
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Customer мэдээлэл шалгаж, 30 хоног төлвийг шинэчилнэ.
              </p>
            </div>

            <div className="inline-flex min-w-[9rem] items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
              <span className="h-2 w-2 rounded-full bg-zinc-500" />
              30 хоног: {isForceSkip ? "true" : "false"}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <section className="space-y-4 rounded-3xl border border-zinc-200 bg-white/80 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
          <h3 className="text-lg font-semibold">Үндсэн мэдээлэл</h3>

          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
              <dt className="text-zinc-500 dark:text-zinc-400">Customer ID</dt>
              <dd className="mt-1 font-medium">
                {formatDisplayValue(getCustomerId(customer))}
              </dd>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
              <dt className="text-zinc-500 dark:text-zinc-400">Entity Type</dt>
              <dd className="mt-1 font-medium">
                {formatDisplayValue(getCustomerEntityType(customer))}
              </dd>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
              <dt className="text-zinc-500 dark:text-zinc-400">Entity ID</dt>
              <dd className="mt-1 font-medium">
                {formatDisplayValue(getCustomerEntityId(customer))}
              </dd>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
              <dt className="text-zinc-500 dark:text-zinc-400">
                Last Serviced Date
              </dt>
              <dd className="mt-1 font-medium">
                {formatDisplayValue(getCustomerLastServicedDate(customer))}
              </dd>
            </div>
            <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950 sm:col-span-2">
              <dt className="text-zinc-500 dark:text-zinc-400">
                Addition Info
              </dt>
              <dd className="mt-1 whitespace-pre-wrap font-medium">
                {formatDisplayValue(getCustomerAdditionInfo(customer))}
              </dd>
            </div>
          </dl>

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h4 className="font-medium">30 хоног</h4>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Энэ customer-г skip хийх эсэх төлөв.
                </p>
              </div>
              <StatusSwitch
                checked={isForceSkip}
                disabled={isSaving}
                ariaLabel="isForceSkip төлвийг солих"
                onToggle={onToggleStatus}
              />
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          {person ? (
            <section className="rounded-3xl border border-zinc-200 bg-white/80 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
              <h3 className="text-lg font-semibold">Person мэдээлэл</h3>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                `Person.cs` моделийн талбарууд.
              </p>

              <dl className="mt-4 grid gap-3 text-sm">
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    First Name
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.firstName ?? person.first_name)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Last Name
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.lastName ?? person.last_name)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Birth Date
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.birthDate ?? person.birth_date)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">Gender</dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.gender)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    National Identity Number
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(
                      person.nationalIdentityNumber ??
                        person.national_identity_number
                    )}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Issued Country
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.issuedCountry ?? person.issued_country)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">Address</dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.address)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Phone Number
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(person.phoneNumber ?? person.phone_number)}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Register Number
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(
                      person.registerNumber ?? person.register_number
                    )}
                  </dd>
                </div>
                <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Driver License Number
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatDisplayValue(
                      person.driverLicenseNumber ?? person.driver_license_number
                    )}
                  </dd>
                </div>
              </dl>
            </section>
          ) : null}

          {party && !person ? (
            <section className="rounded-3xl border border-zinc-200 bg-white/80 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
              <h3 className="text-lg font-semibold">Entity мэдээлэл</h3>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-zinc-950 p-4 text-xs text-zinc-100">
                {JSON.stringify(party, null, 2)}
              </pre>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}

function SkeletonBlock({ className }: { className: string }) {
  return (
    <div
      className={`animate-pulse rounded-2xl bg-zinc-200/80 dark:bg-zinc-800/80 ${className}`}
    />
  );
}

export function CustomerDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="sticky top-4 z-30">
        <div className="space-y-4 rounded-3xl border border-zinc-200 bg-white/90 p-5 shadow-lg shadow-zinc-950/5 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/90 dark:shadow-black/20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SkeletonBlock className="h-10 w-28" />
            <SkeletonBlock className="h-10 w-[8.5rem]" />
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1 space-y-3">
              <SkeletonBlock className="h-9 w-56 max-w-full" />
              <SkeletonBlock className="h-5 w-80 max-w-full" />
            </div>
            <SkeletonBlock className="h-8 w-36" />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(360px,0.8fr)]">
        <section className="space-y-4 rounded-3xl border border-zinc-200 bg-white/80 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
          <SkeletonBlock className="h-7 w-40" />

          <div className="grid gap-4 sm:grid-cols-2">
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-24 w-full sm:col-span-2" />
          </div>

          <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-3">
                <SkeletonBlock className="h-5 w-20" />
                <SkeletonBlock className="h-4 w-48" />
              </div>
              <SkeletonBlock className="h-9 w-[4.5rem] rounded-full" />
            </div>
          </div>
        </section>

        <aside className="space-y-4">
          <section className="space-y-4 rounded-3xl border border-zinc-200 bg-white/80 p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/80">
            <div className="space-y-3">
              <SkeletonBlock className="h-7 w-44" />
              <SkeletonBlock className="h-4 w-40" />
            </div>

            <div className="grid gap-3">
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
              <SkeletonBlock className="h-20 w-full" />
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
