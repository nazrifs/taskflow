import "dotenv/config";

import { SignJWT, jwtVerify } from "jose";

const secret = process.env.JWT_SECRET;

if (!secret || Buffer.from(secret).length < 32) {
  throw new Error("JWT_SECRET must contain at least 32 bytes");
}

const secretKey = new TextEncoder().encode(secret);

const issuer = process.env.JWT_ISSUER ?? "taskflow-api";
const audience = process.env.JWT_AUDIENCE ?? "taskflow-client";

// Generate access token
export const generateAccessToken = async (user: {
  id: bigint;
  email: string;
  role: string;
}) => {
  return await new SignJWT({
    email: user.email,
    role: user.role,
  })
    .setProtectedHeader({
      alg: "HS256",
    })
    .setSubject(user.id.toString())
    .setIssuer(issuer)
    .setAudience(audience)
    .setIssuedAt()
    .setExpirationTime(process.env.JWT_EXPIRES_IN ?? "15m")
    .sign(secretKey);
};

// Verify access token
export const verifyAccessToken = async (token: string) => {
  const { payload } = await jwtVerify(token, secretKey, {
    algorithms: ["HS256"],
    issuer,
    audience,
  });

  return payload;
};
