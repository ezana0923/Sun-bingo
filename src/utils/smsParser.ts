export type BankMethodId = 'CBE' | 'Abyssinia' | 'Telebirr' | 'M-Pesa';
export type DetectedTxType = 'deposit' | 'withdraw' | null;

export interface ParsedEthiopianSmsResult {
  amount: number | null;
  referenceNumber: string | null;
  detectedBank: BankMethodId | null;
  detectedType: DetectedTxType;
}

/**
 * Normalizes a transaction reference number so duplicate checks are 100% reliable
 * (uppercase, strips spaces/dashes/punctuation).
 */
export function normalizeTransactionReference(rawRef?: string | null): string {
  if (!rawRef) return '';
  return String(rawRef)
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '');
}

/**
 * Smart parser for Ethiopian Bank & Mobile Money SMS Receipts (CBE, Telebirr, Bank of Abyssinia / BOA, M-Pesa)
 * Accurately extracts:
 *   1. The transferred / credited / received / debited ETB amount (ignoring 13-digit account numbers, phone numbers, dates, and remaining balance)
 *   2. The Transaction ID / Reference Number (e.g., FT..., TB..., DCO..., BOA..., MP..., or any alphanumeric receipt ID)
 *   3. The Bank / Mobile Money method
 *   4. Whether the SMS represents a Deposit (ገቢ) or a Withdrawal / Payout (ወጪ)
 */
export function parseEthiopianPaymentSms(rawText: string): ParsedEthiopianSmsResult {
  const text = (rawText || '').trim();
  if (!text) {
    return { amount: null, referenceNumber: null, detectedBank: null, detectedType: null };
  }

  // 1. Detect Bank / Payment Method from SMS keywords (English and Amharic)
  let detectedBank: BankMethodId | null = null;
  if (/telebirr|ethio\s*telecom|127\b|ቴሌብር|ኢትዮ\s*ቴሌኮም|የሂሳብ\s*እንቅስቃሴ/i.test(text)) {
    detectedBank = 'Telebirr';
  } else if (/abyssinia|\bboa\b|apollo|አቢሲኒያ|አቢሲንያ/i.test(text)) {
    detectedBank = 'Abyssinia';
  } else if (/m-?pesa|safaricom|ሳፋሪኮም|ኤምፔሳ/i.test(text)) {
    detectedBank = 'M-Pesa';
  } else if (/commercial\s*bank|\bcbe\b|1000\d{5,}|1\*{3,}\d{3,}|\bft[0-9a-z]{5,}|ንግድ\s*ባንክ|ኢትዮጵያ\s*ንግድ/i.test(text)) {
    detectedBank = 'CBE';
  }

  // 1B. Automatically detect Transaction Type: Deposit (ገቢ) vs Withdraw (ወጪ)
  // Note: Never wrap Ethiopic Unicode words in \b because JS \b treats Ethiopic chars as \W!
  let detectedType: DetectedTxType = null;
  const mentionsMerchantAccount =
    /0942742684|251942742684|1000112964936|66816532|0711742684|ezana/i.test(text);
  const hasExplicitCreditKeyword =
    /\b(?:deposit(?:ed)?|credited|received)\b/i.test(text) ||
    /(?:ተቀብለዋል|ደርሶዎታል|ደርሷል|ገብቷል|ገቢ\s*(?:ሆኗል|ተደርጓል)?)/i.test(text);

  if (
    !hasExplicitCreditKeyword &&
    !mentionsMerchantAccount &&
    (/\b(?:withdraw(?:al|n)?|cash\s*out|payout)\b/i.test(text) ||
      /(?:ወጪ\s*ተደርጓል|ተቀንሷል|ገንዘብ\s*ማውጣት|\sወጪ(?:\s|$))/i.test(text))
  ) {
    detectedType = 'withdraw';
  } else if (
    !hasExplicitCreditKeyword &&
    !mentionsMerchantAccount &&
    /\b(?:debited\s+(?:from|with)|you\s+have\s+(?:transferred|sent|paid)\s+(?:etb|birr|br\.?|[\d,]+))\b/i.test(
      text
    )
  ) {
    detectedType = 'withdraw';
  } else if (
    mentionsMerchantAccount ||
    hasExplicitCreditKeyword ||
    /\b(?:transferred|paid|sent)\b/i.test(text) ||
    /(?:ተልኳል|ከፍለዋል)/i.test(text)
  ) {
    detectedType = 'deposit';
  }

  // 2. Extract Transaction ID / Reference Number
  let referenceNumber: string | null = null;

  const refPatterns: RegExp[] = [
    // M-Pesa confirmation prefix e.g. "UA12BCD34E Confirmed."
    /^\s*([A-Z0-9]{8,14})\s+Confirmed\b/i,
    // Explicit labels (English & Amharic, including ቁጥርዎ)
    /(?:የሂሳብ\s*እንቅስቃሴ\s*ቁጥር(?:ዎ)?|የግብይት\s*(?:መለያ\s*)?ቁጥር(?:ዎ)?|ደረሰኝ\s*ቁጥር(?:ዎ)?|መለያ\s*ቁጥር(?:ዎ)?|transaction\s*(?:number|no|id)|trans\.?\s*(?:id|no)|txn\.?\s*(?:id|no|number)|trx\.?\s*(?:id|no)|confirmation\s*(?:code|no|id)|ref(?:erence)?\s*(?:no|number|id)?|receipt\s*(?:no|number|id)?)\s*(?:is|ነው|:|=|-|\.|\s)*\s*([A-Z0-9]{5,26})/i,
    // URL query param or path in CBE / BOA / Telebirr links: ?id=FT24... or /receipt/DCO...
    /(?:[?&/](?:id|ref|trx|tx)=|\/receipt\/)([A-Z0-9]{5,26})/i,
    // Standard CBE FT code (e.g., FT26108XYZ89)
    /\b(FT[A-Z0-9]{6,20})\b/i,
    // Standard Telebirr codes (starting with TB, D*, C*, B*, E*)
    /\b((?:TB|D[A-Z]|C[A-Z]|B[A-Z]|E[A-Z])[A-Z0-9]{6,16})\b/i,
    // Generic 9-12 char alphanumeric ID containing both letters and digits
    /\b(?=[A-Z0-9]*\d)(?=[A-Z0-9]*[A-Z])([B-F][A-Z0-9]{8,11})\b/i,
    // Standard BOA / M-Pesa codes
    /\b((?:BOA|MP)[A-Z0-9]{5,16})\b/i,
  ];

  for (const pattern of refPatterns) {
    const match = text.match(pattern);
    if (match && match[1]) {
      const candidate = normalizeTransactionReference(match[1]);
      // Make sure candidate is not just a keyword or a pure 10-digit phone number or bank account number
      if (
        candidate.length >= 5 &&
        !/^(?:NUMBER|CREDITED|RECEIVED|TRANSFERRED|ACCOUNT|BALANCE|CUSTOMER|ETB|BIRR|CONFIRMED|TELEBIRR|ABYSSINIA)$/i.test(
          candidate
        ) &&
        !/^(?:09|07|251)\d{7,9}$/.test(candidate) &&
        !/^1000\d{8,11}$/.test(candidate)
      ) {
        referenceNumber = candidate;
        break;
      }
    }
  }

  // If still no match, check space-separated tokens (e.g. "100 CE84K29M1P" or standalone ref code)
  if (!referenceNumber) {
    const tokens = text.split(/\s+/).filter(Boolean);
    for (const rawTok of tokens) {
      const cleanTok = rawTok.trim().replace(/^[,.;:!?()[\]]+|[,.;:!?()[\]]+$/g, '');
      if (
        /^[A-Z0-9-]{5,24}$/i.test(cleanTok) &&
        /[0-9]/.test(cleanTok) &&
        (/[A-Z]/i.test(cleanTok) || cleanTok.length >= 6) &&
        !/^(?:09|07)\d{8}$/.test(cleanTok) &&
        !/^(?:\+?251)\d{9}$/.test(cleanTok) &&
        !/^1000\d{8,11}$/.test(cleanTok)
      ) {
        const asNum = Number(cleanTok);
        // Only treat pure numeric token as reference if >= 6 digits (never treat small deposit amounts like "100" or "1500" as ref)
        if (!Number.isFinite(asNum) || cleanTok.length >= 6) {
          referenceNumber = normalizeTransactionReference(cleanTok);
          break;
        }
      }
    }
  }

  if (referenceNumber && !detectedType) {
    detectedType = 'deposit';
  }

  // 3. Extract Transferred / Received / Credited Amount (ETB / Birr / ብር)
  let textWithoutNoise = text
    .replace(
      /(?:current|available|avl|cur|new|total|remaining|account|book|clear|ledger|ዋና|ቀሪ|አሁን\s*ያለዎት)\s*(?:account\s*|ያለዎት\s*)?(?:balance|bal|ሂሳብ(?:ዎ)?|ሒሳብ(?:ዎ)?)\s*(?:is|ነው|:|=|-)?\s*(?:etb|birr|br|ብር)?\.?\s*[\d,]+(?:\.\d{1,2})?\s*(?:etb|birr|br|ብር)?/gi,
      ' '
    )
    .replace(
      /(?:service\s*(?:charge|fee)|commission|vat|tax|የአገልግሎት\s*ክፍያ|ክፍያ|ኮሚሽን)\s*(?:is|ነው|:|=|-|of)?\s*(?:etb|birr|br|ብር)?\.?\s*[\d,]+(?:\.\d{1,2})?\s*(?:etb|birr|br|ብር)?/gi,
      ' '
    )
    .replace(/\+?251[79]\d{8}\b/g, ' ')
    .replace(/\b0[79]\d{8}\b/g, ' ')
    .replace(/\b1000\d{7,11}\b/g, ' ')
    .replace(/\b1\*{2,}\d{3,5}\b/g, ' ')
    .replace(/\b66816532\b/g, ' ')
    .replace(/\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b/g, ' ')
    .replace(/\b\d{4}[/-]\d{1,2}[/-]\d{1,2}\b/g, ' ')
    .replace(/\b\d{1,2}:\d{2}(?::\d{2})?\b/g, ' ');

  if (referenceNumber) {
    const escapedRef = referenceNumber.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    textWithoutNoise = textWithoutNoise.replace(new RegExp(escapedRef, 'gi'), ' ');
  }

  let amount: number | null = null;

  const amountPatterns: RegExp[] = [
    // 1. Action + Currency + Amount: "transferred ETB 1,500.00", "credited with/by ETB 1,500.00", "received ETB 1,500"
    /(?:transferred|received|credited(?:\s+(?:with|by))?|debited(?:\s+(?:with|by))?|paid|sent|deposit(?:ed)?|withdraw(?:n|al)?|amount(?:\s+of)?|sum\s+of)\s*(?:etb|birr|br\.?|ብር)?\.?\s*([\d,]+(?:\.\d{1,2})?)\s*(?:etb|birr|br\.?|ብር)?/i,
    // 2. Currency right before number: "ETB 1,500.00", "ETB1,500", "Birr 1,500.00", "ብር 1,500", "Br. 1,500"
    /(?:^|[^a-zA-Z])(?:etb|birr|br\.?|ብር)\.?\s*:?\s*([\d,]+(?:\.\d{1,2})?)/i,
    // 3. Number right before Currency: "1,500.00 ETB", "1,500 Birr", "1,500 ብር", "1500ብር"
    /([\d,]+(?:\.\d{1,2})?)\s*(?:etb|birr|br\.?|ብር)(?:[^a-zA-Z]|$)/i,
    // 4. Amharic action keywords: "1,500 ብር ገቢ", "መጠን: 1,500", "የተላከው: 1,500", "ወጪ: 500"
    /(?:መጠን|የተላከው|የተከፈለው|ገቢ\s*የተደረገው|ወጪ\s*የተደረገው|ገቢ|ወጪ|ብር\s*መጠን)\s*(?:is|ነው|:|=|-)?\s*(?:etb|birr|br\.?|ብር)?\s*([\d,]+(?:\.\d{1,2})?)/i,
    // 5. Formatted currency number with comma or .00 decimals (e.g., "1,500" or "1500.00" or "1,500.00")
    /\b(\d{1,3}(?:,\d{3})+(?:\.\d{1,2})?|\d+\.\d{2})\b/,
  ];

  for (const pattern of amountPatterns) {
    const match = textWithoutNoise.match(pattern);
    if (match && match[1]) {
      const cleanNum = parseFloat(match[1].replace(/,/g, ''));
      if (Number.isFinite(cleanNum) && cleanNum >= 5 && cleanNum <= 500000) {
        amount = cleanNum;
        break;
      }
    }
  }

  // 6. If still null and the input contains a standalone number (e.g. user typed "1,500" or "1500 FT26108XYZ")
  if (amount === null) {
    const standaloneMatches = textWithoutNoise.match(/\b(\d{1,3}(?:,\d{3})+|\d{2,6})(?:\.\d{1,2})?\b/g);
    if (standaloneMatches) {
      for (const token of standaloneMatches) {
        const cleanNum = parseFloat(token.replace(/,/g, ''));
        // Ignore year numbers like 2025/2026 if there are other tokens, or accept if it's the only number
        if (
          Number.isFinite(cleanNum) &&
          cleanNum >= 10 &&
          cleanNum <= 500000 &&
          (standaloneMatches.length === 1 || (cleanNum !== 2025 && cleanNum !== 2026))
        ) {
          amount = cleanNum;
          break;
        }
      }
    }
  }

  return {
    amount,
    referenceNumber,
    detectedBank,
    detectedType,
  };
}

