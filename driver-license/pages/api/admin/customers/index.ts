import type { NextApiRequest, NextApiResponse } from "next";
import { auth } from "@/auth";
import { listMockCustomers } from "@/lib/mock-customers";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await auth(req, res);

  if (!session) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  const query = typeof req.query.q === "string" ? req.query.q : "";

  res.status(200).json({
    data: listMockCustomers(query),
  });
}
