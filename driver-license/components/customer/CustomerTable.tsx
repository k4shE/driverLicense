"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  type CustomerRecord,
  getCustomerDisplayName,
  getCustomerId,
  getCustomerIsForceSkip,
  getCustomerPerson,
  getCustomerPersonDriverLicenseNumber,
  getCustomerPersonPhoneNumber,
  getCustomerPersonRegisterNumber,
} from "@/lib/customer";
import { updateCustomerIsForceSkip } from "@/lib/customer-api";
import { formatDisplayValue, extractErrorMessage } from "@/lib/utils";
import { useToast } from "@/components/common/Toast";
import { ConfirmDeleteModal } from "@/components/common/ConfirmDeleteModal";
import { StatusSwitch } from "@/components/customer/StatusSwitch";

type CustomerTableProps = {
  items: CustomerRecord[];
};

type PendingChange = {
  customerId: string;
  customerName: string;
  nextValue: boolean;
} | null;

export function CustomerTable({ items }: CustomerTableProps) {
  const [rows, setRows] = useState(items);
  const [pendingChange, setPendingChange] = useState<PendingChange>(null);
  const [savingCustomerId, setSavingCustomerId] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    setRows(items);
    setPendingChange(null);
    setSavingCustomerId(null);
  }, [items]);

  const handleToggleRequest = (item: CustomerRecord) => {
    const customerId = getCustomerId(item);

    if (customerId === null || customerId === undefined) {
      showToast("Customer ID олдсонгүй.", "error");
      return;
    }

    setPendingChange({
      customerId: String(customerId),
      customerName: getCustomerDisplayName(item),
      nextValue: !getCustomerIsForceSkip(item),
    });
  };

  const handleConfirm = async () => {
    if (!pendingChange) {
      return;
    }

    setSavingCustomerId(pendingChange.customerId);

    try {
      const updated = await updateCustomerIsForceSkip(
        pendingChange.customerId,
        pendingChange.nextValue
      );

      setRows((currentRows) =>
        currentRows.map((row) => {
          const rowCustomerId = getCustomerId(row);

          if (String(rowCustomerId ?? "") !== pendingChange.customerId) {
            return row;
          }

          return updated;
        })
      );

      showToast(
        `${pendingChange.customerName} customer-ийн 30 хоног төлөв шинэчлэгдлээ.`,
        "success"
      );
      setPendingChange(null);
    } catch (error) {
      showToast(
        extractErrorMessage(error, "Төлөв хадгалах үед алдаа гарлаа."),
        "error"
      );
    } finally {
      setSavingCustomerId(null);
    }
  };

  return (
    <>
      <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white/70 dark:border-zinc-800 dark:bg-zinc-950/40">
        <table className="min-w-[960px] w-full text-sm">
          <thead className="bg-zinc-50 text-xs uppercase text-zinc-600 dark:bg-zinc-950 dark:text-zinc-300">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">Үйлчлүүлэгч</th>
              <th className="px-4 py-3 text-left font-semibold">РД</th>
              <th className="px-4 py-3 text-left font-semibold">Утас</th>
              <th className="px-4 py-3 text-left font-semibold">
                Үнэмлэхний дугаар
              </th>
              <th className="w-[220px] px-4 py-3 text-left font-semibold">
                30 хоног
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {rows.map((item) => {
              const customerId = getCustomerId(item);
              const href = customerId ? `/customers/${customerId}` : null;
              const person = getCustomerPerson(item);
              const isForceSkip = getCustomerIsForceSkip(item);
              const isSaving = savingCustomerId === String(customerId ?? "");

              return (
                <tr
                  key={String(customerId ?? getCustomerDisplayName(item))}
                  className="bg-white text-zinc-800 transition hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800/70"
                >
                  <td className="px-4 py-3">
                    {href ? (
                      <Link
                        href={href}
                        className="group flex flex-col rounded-md outline-none focus-visible:ring-2 focus-visible:ring-zinc-400"
                      >
                        <span className="font-semibold group-hover:underline">
                          {getCustomerDisplayName(item)}
                        </span>
                        <span className="text-xs text-zinc-500">
                          ID: {formatDisplayValue(customerId)}
                        </span>
                      </Link>
                    ) : (
                      <div className="flex flex-col">
                        <span className="font-semibold">
                          {getCustomerDisplayName(item)}
                        </span>
                        <span className="text-xs text-zinc-500">
                          ID: {formatDisplayValue(customerId)}
                        </span>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {formatDisplayValue(
                      person ? getCustomerPersonRegisterNumber(person) : undefined
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {formatDisplayValue(
                      person ? getCustomerPersonPhoneNumber(person) : undefined
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {formatDisplayValue(
                      person
                        ? getCustomerPersonDriverLicenseNumber(person)
                        : undefined
                    )}
                  </td>
                  <td className="w-[220px] px-4 py-3">
                    <div className="flex min-w-[180px] items-center gap-3">
                      <StatusSwitch
                        checked={isForceSkip}
                        disabled={isSaving}
                        ariaLabel={`${getCustomerDisplayName(
                          item
                        )} customer-ийн 30 хоног төлвийг өөрчлөх`}
                        onToggle={() => handleToggleRequest(item)}
                      />
                      <span className="inline-flex min-w-[5.5rem] items-center justify-center rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                        {isSaving ? "saving..." : isForceSkip ? "true" : "false"}
                      </span>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <ConfirmDeleteModal
        isOpen={Boolean(pendingChange)}
        title="30 хоног төлөв өөрчлөх үү?"
        description={
          pendingChange
            ? `${pendingChange.customerName} customer-ийн төлвийг ${
                pendingChange.nextValue ? "true" : "false"
              } болгож хадгалах уу?`
            : ""
        }
        isLoading={Boolean(savingCustomerId)}
        onClose={() => setPendingChange(null)}
        onConfirm={() => void handleConfirm()}
      />
    </>
  );
}
