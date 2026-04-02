import type { NextApiRequest, NextApiResponse } from "next";
import { auth } from "@/auth";
import {
  getMockCustomerById,
  updateMockCustomer,
  updateMockCustomerIsForceSkip,
} from "@/lib/mock-customers";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await auth(req, res);

  if (!session) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  const id = typeof req.query.id === "string" ? req.query.id : "";

  if (req.method === "GET") {
    const customer = getMockCustomerById(id);

    if (!customer) {
      res.status(404).json({ message: "Customer not found" });
      return;
    }

    res.status(200).json({ data: customer });
    return;
  }

  if (req.method === "PUT") {
    const body = req.body as {
      isForceSkip?: unknown;
      additionInfo?: unknown;
      lastServicedDate?: unknown;
    };

    if (typeof body.isForceSkip !== "boolean") {
      res.status(400).json({ message: "`isForceSkip` must be boolean" });
      return;
    }

    const customer =
      typeof body.additionInfo === "string" || body.additionInfo === null
        ? updateMockCustomer(id, {
            isForceSkip: body.isForceSkip,
            additionInfo:
              typeof body.additionInfo === "string" ? body.additionInfo : null,
            lastServicedDate:
              typeof body.lastServicedDate === "string"
                ? body.lastServicedDate
                : null,
          })
        : updateMockCustomerIsForceSkip(id, body.isForceSkip);

    if (!customer) {
      res.status(404).json({ message: "Customer not found" });
      return;
    }

    res.status(200).json({ data: customer });
    return;
  }

  res.setHeader("Allow", "GET, PUT");
  res.status(405).json({ message: "Method not allowed" });
}
