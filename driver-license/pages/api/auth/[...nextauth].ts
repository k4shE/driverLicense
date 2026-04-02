import type { NextApiRequest, NextApiResponse } from "next";
import { handlers } from "@/auth";

type SupportedMethod = "GET" | "POST";

function getRequestUrl(req: NextApiRequest) {
  const protocolHeader = req.headers["x-forwarded-proto"];
  const protocol = Array.isArray(protocolHeader)
    ? protocolHeader[0]
    : protocolHeader ?? "http";
  const host = req.headers.host ?? "localhost:3000";

  return new URL(req.url ?? "/api/auth", `${protocol}://${host}`);
}

function toHeaders(requestHeaders: NextApiRequest["headers"]) {
  const headers = new Headers();

  for (const [key, value] of Object.entries(requestHeaders)) {
    if (value === undefined) {
      continue;
    }

    if (Array.isArray(value)) {
      value.forEach((entry) => headers.append(key, entry));
      continue;
    }

    headers.set(key, value);
  }

  return headers;
}

function buildRequestBody(req: NextApiRequest, headers: Headers) {
  if (req.method === "GET" || req.method === "HEAD") {
    return undefined;
  }

  if (typeof req.body === "string" || Buffer.isBuffer(req.body)) {
    return typeof req.body === "string" ? req.body : new Uint8Array(req.body);
  }

  const contentType = headers.get("content-type") ?? "";

  if (contentType.includes("application/x-www-form-urlencoded")) {
    const searchParams = new URLSearchParams();

    for (const [key, value] of Object.entries(req.body ?? {})) {
      if (value === undefined) {
        continue;
      }

      if (Array.isArray(value)) {
        value.forEach((entry) => searchParams.append(key, String(entry)));
        continue;
      }

      searchParams.set(key, String(value));
    }

    return searchParams;
  }

  if (req.body && typeof req.body === "object") {
    return JSON.stringify(req.body);
  }

  return undefined;
}

async function sendWebResponse(response: Response, res: NextApiResponse) {
  const setCookie =
    typeof (response.headers as Headers & { getSetCookie?: () => string[] })
      .getSetCookie === "function"
      ? (response.headers as Headers & { getSetCookie: () => string[] })
          .getSetCookie()
      : [];

  for (const [key, value] of response.headers.entries()) {
    if (key.toLowerCase() === "set-cookie") {
      continue;
    }

    res.setHeader(key, value);
  }

  if (setCookie.length > 0) {
    res.setHeader("set-cookie", setCookie);
  }

  res.status(response.status);
  const body = Buffer.from(await response.arrayBuffer());
  res.send(body);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const method = req.method === "POST" ? "POST" : "GET";
  const authHandler = handlers[method as SupportedMethod];
  const headers = toHeaders(req.headers);
  const request = new Request(getRequestUrl(req), {
    method,
    headers,
    body: buildRequestBody(req, headers),
  });

  const response = await authHandler(request as never);
  await sendWebResponse(response, res);
}
