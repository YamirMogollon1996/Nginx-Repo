import { timingSafeEqual } from "node:crypto";
import { env } from "node:process";
import type { Request, Response, NextFunction } from "express";

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const expectedToken = env.API_TOKEN;

  if (!expectedToken) {
    res.status(500).json({ error: "El servidor no tiene configurado API_TOKEN." });
    return;
  }

  const authorization = req.get("authorization")?.trim();
  const tokenMatch = authorization?.match(/^Bearer\s+(\S+)$/i);

  if (!tokenMatch?.[1]) {
    res.set("WWW-Authenticate", "Bearer");
    res.status(401).json({ error: "Se requiere un token Bearer válido." });
    return;
  }

  const providedToken = Buffer.from(tokenMatch[1], "utf8");
  const configuredToken = Buffer.from(expectedToken, "utf8");

  if (
    providedToken.length !== configuredToken.length ||
    !timingSafeEqual(providedToken, configuredToken)
  ) {
    res.set("WWW-Authenticate", "Bearer");
    res.status(401).json({ error: "Se requiere un token Bearer válido." });
    return;
  }

  next();
}
