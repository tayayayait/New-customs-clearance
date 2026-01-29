export interface CargoProgress {
  cargMtNo: string; // 화물관리번호
  mblNo: string; // MBL 번호
  hblNo: string; // HBL 번호
  etprDt: string; // 입항일자
  shipNatNm: string; // 선박국적
  jngIpArNm: string; // 적재항
  cntrGcnt: string; // 컨테이너 개수
  csclPrgsStts: string; // 통관진행상태 (예: 입항보고 수리, 하선신고 수리 ...)
  prgsStts: string; // 진행상태 코드
  prgsSttsDesc: string; // 진행상태 설명
}

// NOTE: This interface maps to the XML structure generally returned by UNI-PASS
// We might need to adjust fields based on the actual response.
export interface CustomsApiResponse {
  result: boolean;
  message?: string;
  data?: CargoProgress;
}

const API_KEY = import.meta.env.VITE_CUSTOMS_API_KEY;

// Use local proxy path to avoid CORS issues
const PROXY_URL = '/api/unipass/ext/rest/cargCsclPrgsInfoQry/retrieveCargCsclPrgsInfo';

export const fetchCargoProgress = async (mblNo: string, hblNo: string = '', blYy: string = new Date().toISOString().slice(0, 4)): Promise<CustomsApiResponse> => {
  if (!API_KEY) {
    console.error("VITE_CUSTOMS_API_KEY is not set.");
    // For testing purposes without key, we might want to allow proceeding if using a backend that injects it, 
    // but here we are client-side.
    // return { result: false, message: "API Key Missing" };
  }

  // Construct Query Parameters
  const queryParams = new URLSearchParams({
    crkyCn: API_KEY, 
    mblNo: mblNo,
    hblNo: hblNo,
    blYy: blYy, 
  });

  const url = `${PROXY_URL}?${queryParams.toString()}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      // headers: { 'Accept': 'application/xml' } // UNI-PASS returns XML by default
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const xmlText = await response.text();
    return parseCargoXML(xmlText);

  } catch (error) {
    console.error("API Fetch Error:", error);
    return { result: false, message: error instanceof Error ? error.message : "Network Error" };
  }
};

const parseCargoXML = (xmlString: string): CustomsApiResponse => {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlString, "text/xml");

  // Check for API level error (often in <tCnt> or specific error tags)
  // UNI-PASS usually has <cargCsclPrgsInfoQryRtnVo> as root or similar.
  
  // Basic check for error message in XML
  const errorNode = xmlDoc.querySelector("ntceInfo"); // Sometimes used for errors?
  // Actually UNI-PASS often puts error details in typical envelope.
  // Let's look for known fields.

  const cargoInfo = xmlDoc.querySelector("cargCsclPrgsInfoQryRtnVo_1"); // Often the main tag suffix changes
  // Or just searching for specific tags globally if structure is flat.
  
  // Let's try to grab header info.
  // We will iterate to find the latest status if list is returned, 
  // but typically the main header has summary.
  
  // For 'Progress', usually there is a list of steps. We typically want the latest status.
  // But for this 'Cargo Detail' dashboard, we might want the summary fields.
  
  const tCnt = xmlDoc.getElementsByTagName("tCnt")[0]?.textContent;
  if (tCnt === "0") {
      return { result: false, message: "No Data Found" };
  }

  // Extracting representative fields
  // Note: Tag names are case-sensitive in XML. UNI-PASS tags are often camelCase.
  
  const mbl = xmlDoc.getElementsByTagName("mblNo")[0]?.textContent || "";
  const hbl = xmlDoc.getElementsByTagName("hblNo")[0]?.textContent || "";
  const csclPrgsStts = xmlDoc.getElementsByTagName("csclPrgsStts")[0]?.textContent || ""; // Current Status
  const prgsSttsRaw = xmlDoc.getElementsByTagName("prgsStts")[0]?.textContent || "";
  
  // If we can't find direct status, we might need to look at the list
  const cargoMtNo = xmlDoc.getElementsByTagName("cargMtNo")[0]?.textContent || "";
  
  if (!mbl && !hbl && !cargoMtNo) {
     // Likely an error or bad parse
     return { result: false, message: "Failed to parse XML or Invalid Data" };
  }

  const result: CargoProgress = {
      mblNo: mbl,
      hblNo: hbl,
      cargMtNo: cargoMtNo,
      etprDt: xmlDoc.getElementsByTagName("etprDt")[0]?.textContent || "",
      shipNatNm: xmlDoc.getElementsByTagName("shipNatNm")[0]?.textContent || "",
      jngIpArNm: xmlDoc.getElementsByTagName("jngIpArNm")[0]?.textContent || "",
      cntrGcnt: xmlDoc.getElementsByTagName("cntrGcnt")[0]?.textContent || "0",
      csclPrgsStts: csclPrgsStts,
      prgsStts: prgsSttsRaw,
      prgsSttsDesc: "" // Map code to desc if needed
  };

  return { result: true, data: result };
};
