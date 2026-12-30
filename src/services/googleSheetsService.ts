import { getAccessToken } from './googleAuth';
import { LeadRecord } from '../components/BookingTourModal';

const STORAGE_KEY_SHEET_ID = 'btr_google_sheet_id';
const STORAGE_KEY_SHEET_URL = 'btr_google_sheet_url';

export interface SheetInfo {
  id: string;
  url: string;
  title: string;
}

export const getStoredSheetInfo = (): SheetInfo | null => {
  const id = localStorage.getItem(STORAGE_KEY_SHEET_ID);
  const url = localStorage.getItem(STORAGE_KEY_SHEET_URL);
  if (id && url) {
    return { id, url, title: 'The Big Trees Residence - Rekap Booking Kavling' };
  }
  return null;
};

export const setStoredSheetInfo = (id: string, url: string) => {
  localStorage.setItem(STORAGE_KEY_SHEET_ID, id);
  localStorage.setItem(STORAGE_KEY_SHEET_URL, url);
};

export const clearStoredSheetInfo = () => {
  localStorage.removeItem(STORAGE_KEY_SHEET_ID);
  localStorage.removeItem(STORAGE_KEY_SHEET_URL);
};

/**
 * Creates a brand new Google Spreadsheet in the user's Google Drive
 * with formatted headers.
 */
export const createBookingSpreadsheet = async (accessToken: string): Promise<SheetInfo> => {
  const headers = [
    'Waktu Registrasi',
    'No Registrasi',
    'Nama Pemohon',
    'Nomor WhatsApp',
    'Email',
    'Kavling',
    'Tipe Unit',
    'Harga Unit',
    'Tanggal Survey',
    'Sesi Waktu',
    'Catatan Pemohon',
    'Nomor Tujuan WA',
  ];

  const createRes = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      properties: {
        title: `The Big Trees Residence - Rekap Booking Kavling (${new Date().toLocaleDateString('id-ID')})`,
      },
      sheets: [
        {
          properties: {
            title: 'Rekap Booking',
            gridProperties: {
              frozenRowCount: 1,
            },
          },
          data: [
            {
              startRow: 0,
              startColumn: 0,
              rowData: [
                {
                  values: headers.map((header) => ({
                    userEnteredValue: { stringValue: header },
                    userEnteredFormat: {
                      textFormat: { bold: true, foregroundColor: { red: 1, green: 1, blue: 1 } },
                      backgroundColor: { red: 0.05, green: 0.45, blue: 0.25 },
                      horizontalAlignment: 'CENTER',
                    },
                  })),
                },
              ],
            },
          ],
        },
      ],
    }),
  });

  if (!createRes.ok) {
    const errorData = await createRes.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `Gagal membuat spreadsheet: ${createRes.statusText}`
    );
  }

  const sheetData = await createRes.json();
  const spreadsheetId = sheetData.spreadsheetId;
  const spreadsheetUrl =
    sheetData.spreadsheetUrl || `https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`;

  setStoredSheetInfo(spreadsheetId, spreadsheetUrl);

  return {
    id: spreadsheetId,
    url: spreadsheetUrl,
    title: sheetData.properties?.title || 'The Big Trees Residence - Rekap Booking Kavling',
  };
};

/**
 * Appends a lead row to the spreadsheet.
 */
export const appendLeadToSheet = async (
  lead: LeadRecord,
  spreadsheetId: string,
  accessToken: string
): Promise<boolean> => {
  const rowData = [
    new Date(lead.createdAt).toLocaleString('id-ID'),
    lead.id,
    lead.fullName,
    lead.phone,
    lead.email,
    lead.lotCode,
    lead.unitName,
    lead.priceText,
    lead.preferredDate,
    lead.timeSession,
    lead.notes || '-',
    lead.targetPhone || '6281320150418',
  ];

  // Try appending to the first sheet
  const range = 'A1';
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
    range
  )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const appendRes = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values: [rowData],
    }),
  });

  if (!appendRes.ok) {
    const errorData = await appendRes.json().catch(() => ({}));
    throw new Error(
      errorData.error?.message || `Gagal menambahkan baris: ${appendRes.statusText}`
    );
  }

  return true;
};

/**
 * Sync multiple leads at once to a sheet.
 */
export const syncAllLeadsToSheet = async (
  leads: LeadRecord[],
  spreadsheetId: string,
  accessToken: string
): Promise<number> => {
  if (leads.length === 0) return 0;

  const rows = leads.map((lead) => [
    new Date(lead.createdAt).toLocaleString('id-ID'),
    lead.id,
    lead.fullName,
    lead.phone,
    lead.email,
    lead.lotCode,
    lead.unitName,
    lead.priceText,
    lead.preferredDate,
    lead.timeSession,
    lead.notes || '-',
    lead.targetPhone || '6281320150418',
  ]);

  const range = 'A1';
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${encodeURIComponent(
    range
  )}:append?valueInputOption=USER_ENTERED&insertDataOption=INSERT_ROWS`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      values: rows,
    }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.error?.message || `Gagal sinkronisasi data: ${res.statusText}`);
  }

  return leads.length;
};
