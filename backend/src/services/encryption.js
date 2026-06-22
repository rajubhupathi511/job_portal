const { compactDecrypt, CompactEncrypt, importPKCS8, importSPKI,SignJWT, jwtVerify } = require("jose");

async function encrypt(data) {
  const JWT_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----\n${process.env.ENC_DEC_PUBLIC_KEY}\n-----END PUBLIC KEY-----\n`;
  const publicKey = await importSPKI(JWT_PUBLIC_KEY, "RSA-OAEP");

  const payload = typeof data === 'string' ? data : JSON.stringify(data);
  return await new CompactEncrypt(new TextEncoder().encode(payload))
    .setProtectedHeader({ alg: "RSA-OAEP", enc: "A256GCM" })
    .encrypt(publicKey);
}

async function decrypt(payload) {
  if (!payload) {
    return null;
  }
  
  const JWT_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----\n${process.env.ENC_DEC_PRIVATE_KEY}\n-----END PRIVATE KEY-----\n`;
  const privateKey = await importPKCS8(JWT_PRIVATE_KEY, "RSA-OAEP");
  const { plaintext } = await compactDecrypt(payload, privateKey);
  
  return new TextDecoder().decode(plaintext);  
}

async function decryptJSON(payload) {
  if (!payload) {
    return null;
  }

  const decrypted = await decrypt(payload);

  if (!decrypted) {
    return null;
  }

  try {
    return JSON.parse(decrypted);
  } catch (_) {
    return decrypted;
  }
}

const encryptPayload = async (data) => {
  try {
    return await encrypt(data);
  } catch (e) {
    console.error('Encryption error:', e);
  }
  return null;
};

const decryptPayload = async (data) => {
  try {
    if (!data) {
      return {};
    }

    return await decryptJSON(data);
  } catch (e) {
    console.error('Decryption error:', e);
  }
  return {
    error: "Invalid data"
  };
};

const getPrivateKey = async () => {
  const JWT_PRIVATE_KEY = `-----BEGIN PRIVATE KEY-----\n${process.env.JWT_PRIVATE_KEY}\n-----END PRIVATE KEY-----\n`;
    const key = await importPKCS8(JWT_PRIVATE_KEY, "EdDSA");
    return key
}

const getPublicKey = async () => {
  const JWT_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----\n${process.env.JWT_PUBLIC_KEY}\n-----END PUBLIC KEY-----\n`;
    const key = await importSPKI(JWT_PUBLIC_KEY, "EdDSA");
    return key
}



async function generateToken(payload) {
    const privateKey = await getPrivateKey();

  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "EdDSA" })
    .setIssuedAt()
    .setExpirationTime("6h")
    .sign(privateKey);
}

async function verifyToken(token) {
const publicKey = await getPublicKey();
  const { payload } = await jwtVerify(token, publicKey);

  return payload;
}

module.exports = {
  encrypt,
  decrypt,
  decryptJSON,
  encryptPayload,
  decryptPayload,
  getPrivateKey,
  getPublicKey,
  generateToken,
  verifyToken
};
