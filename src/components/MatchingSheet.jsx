import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Search, Package, X } from "lucide-react";
import API_CONFIG, { safeValue } from "../utils/config.jsx";
import { MatchingTable } from "../components/shared/MatchingTable.jsx";
import { CustomerDetailsModal } from "../components/shared/CustomerDetailsModal.jsx";
import { VendorResponseModal } from "../components/shared/VendorResponseModal.jsx";
import axios from "axios";
import { base_url } from "../utils/api.js";

export const MatchingSheet = () => {
  const [matchingData, setMatchingData] = useState([]);
  const [loadingMatching, setLoadingMatching] = useState(true);
  const [matchingError, setMatchingError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBuyer, setSelectedBuyer] = useState(null);
  const [expandedRow, setExpandedRow] = useState(null);
  const [rfqStatus, setRfqStatus] = useState({});
  const [newEntries, setNewEntries] = useState(new Set());
  const [vendorResponseModal, setVendorResponseModal] = useState({
    isOpen: false,
    data: null,
    matchData: null,
  });
  const [selectedVendors, setSelectedVendors] = useState({});
  // const [vendorResponses, setVendorResponses] = useState([]);
  const [vendorDataMap, setVendorDataMap] = useState({});
  const [loadingVendors, setLoadingVendors] = useState({});
  const [vendorResponses, setVendorResponses] = useState({});
  // console.log("🔄 MatchingSheet Rendered", vendorResponses);




  // const fetchVendorResponses = useCallback(async () => {
  //   try {
  //     const response = await fetch(API_CONFIG.RFQ_API_URL, {
  //       method: "GET",
  //       headers: {
  //         "Content-Type": "application/json",
  //         "ngrok-skip-browser-warning": "true",
  //       },
  //     });
      

  //     if (!response.ok) {
  //       console.warn("⚠️ RFQ API returned non-OK status:", response.status);
  //       setVendorResponses([]);
  //       return;
  //     }

  //     const contentType = response.headers.get("content-type");
  //     if (!contentType || !contentType.includes("application/json")) {
  //       console.warn("⚠️ RFQ API did not return JSON, skipping vendor responses");
  //       setVendorResponses([]);
  //       return;
  //     }

  //     const result = await response.json();
  //     const responsesData = result?.data || [];
      
  //     console.log("✅ Fetched Vendor Responses:", responsesData);
  //     setVendorResponses(responsesData);
  //   } catch (err) {
  //     console.warn("⚠️ Could not fetch vendor responses:", err.message);
  //     setVendorResponses([]);
  //   }
  // }, []);

  const fetchVendorResponses = useCallback(async (matchId) => {
  if (!matchId) {
    console.warn("⚠️ fetchVendorResponses called without matchId");
    return;
  }

  try {
    const response = await axios.get(
      `${base_url}/api/rfq/by-match/${matchId}`
    );
    // console.log("✅ RFQ API Response:", response);

    if (response?.data?.success) {
      setVendorResponses(prev => ({
        ...prev,
        [matchId]: response.data.data || [],
      }));
    } else {
      setVendorResponses(prev => ({
        ...prev,
        [matchId]: [],
      }));
    }
  } catch (error) {
    console.error(
      `❌ Failed to fetch RFQ responses for Match ${matchId}:`,
      error.message
    );

    setVendorResponses(prev => ({
      ...prev,
      [matchId]: [],
    }));
  }
}, []);

  const fetchVendorsForMatch = useCallback(async (matchId, customerData) => {
    console.log("🔵 fetchVendorsForMatch called with:", { matchId, customerData });
    
    if (vendorDataMap[matchId]) {
      console.log(`✅ Vendors already loaded for Match ID: ${matchId}`);
      return;
    }

    setLoadingVendors(prev => ({ ...prev, [matchId]: true }));

    try {
      const url = API_CONFIG.GET_VENDORS_FOR_MATCH(matchId);
      console.log(`🔄 Fetching vendors from URL: ${url}`);

      const response = await fetch(url, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch vendors. Status: ${response.status}`);
      }

      const result = await response.json();
      console.log("📦 Full API Response:", result);

      let vendors = [];
      
      if (result.data && Array.isArray(result.data) && result.data.length > 0) {
        const apiData = result.data[0];
        
        if (apiData.products && Array.isArray(apiData.products)) {
          vendors = apiData.products;
        }
        
        console.log("✅ Extracted vendors:", vendors.length);

        if (vendors.length > 0) {
          const vendorsWithMatchId = vendors.map(v => ({
            ...v,
            matchId: matchId,
            customerId: apiData.customerId || customerData?.customerId,
            customerName: apiData.customerName || customerData?.customerName,
            customerEmail: apiData.customerEmail || customerData?.customerEmail,
            customerWhatsapp: apiData.customerNumber || customerData?.customerWhatsapp,
            productNeeded: apiData.productReq || customerData?.productNeeded,
            totalQuantity: apiData.totalQuantity || customerData?.totalQuantity,
          }));

          setVendorDataMap(prev => ({ ...prev, [matchId]: vendorsWithMatchId }));
        } else {
          setVendorDataMap(prev => ({ ...prev, [matchId]: [] }));
        }
      } else {
        setVendorDataMap(prev => ({ ...prev, [matchId]: [] }));
      }
    } catch (err) {
      console.error(`❌ Error fetching vendors for Match ID ${matchId}:`, err);
      setVendorDataMap(prev => ({ ...prev, [matchId]: [] }));
    } finally {
      setLoadingVendors(prev => ({ ...prev, [matchId]: false }));
    }
  }, [vendorDataMap]);

  const fetchMatchingData = useCallback(async () => {
    if (!API_CONFIG.MATCHING_API_URL) {
      setMatchingError("Configuration Error: MATCHING_API_URL not set");
      setLoadingMatching(false);
      return;
    }

    setLoadingMatching(true);
    setMatchingError("");

    try {
      const response = await fetch(API_CONFIG.MATCHING_API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch data: ${response.status}`);
      }

      const data = await response.json();
      const newMatchingData = data?.data || data || [];

      // console.log("📊 Fetched matching data:", newMatchingData.length, "requests");

      if (matchingData.length > 0 && newMatchingData.length > matchingData.length) {
        const newCount = newMatchingData.length - matchingData.length;
        const newIds = new Set();
        for (let i = 0; i < newCount; i++) {
          newIds.add(i);
        }
        setNewEntries(newIds);
        setTimeout(() => setNewEntries(new Set()), 5000);
      }

      setMatchingData(newMatchingData);
      setLoadingMatching(false);
    } catch (err) {
      console.error("❌ Error fetching matching data:", err);
      setMatchingError("Failed to load data. Error: " + err.message);
      setLoadingMatching(false);
    }
  }, [matchingData.length]);

  useEffect(() => {
    fetchMatchingData();
    // fetchVendorResponses();

    const interval = setInterval(() => {
      fetchMatchingData();
      // fetchVendorResponses();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchMatchingData, fetchVendorResponses]);

  const sendRFQ = async (vendor, rfqKey) => {
    if (!API_CONFIG.N8N_WEBHOOK_URL) {
      alert("⚠️ Configuration Error: Webhook URL not configured!");
      return;
    }

    const vendorContact = safeValue(vendor.Potential_Buyer_1_Contact_Details);
    if (vendorContact === "—") {
      alert("⚠️ Vendor contact number not available!");
      return;
    }

    setRfqStatus(prev => ({ ...prev, [rfqKey]: "sending" }));

    try {
      const response = await fetch(API_CONFIG.N8N_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          matchID: vendor.matchId,
          customerId: vendor.customerId,
          customerName: vendor.customerName,
          customerEmail: vendor.customerEmail,
          customerWhatsapp: vendor.customerWhatsapp,
          productType: vendor.productNeeded,
          quantity: vendor.totalQuantity,
          vendorItemId: safeValue(vendor.id),
          vendorContact: vendorContact,
          vendorEmail: safeValue(vendor.Potential_Buyer_1_Email),
          vendorName: safeValue(vendor.Potential_Buyer_1),
          itemDescription: safeValue(vendor.Item_Description),
          availableQty: safeValue(vendor.Quantity),
          price: safeValue(vendor.Unit_Price),
        }),
      });

      if (response.ok) {
        setRfqStatus(prev => ({ ...prev, [rfqKey]: "sent" }));
        alert(`✅ RFQ Sent Successfully!`);

        setTimeout(() => {
          setRfqStatus(prev => ({ ...prev, [rfqKey]: null }));
          fetchVendorResponses();
        }, 3000);
      } else {
        throw new Error("Failed to send RFQ");
      }
    } catch (error) {
      console.error("Error sending RFQ:", error);
      alert("❌ Failed to send RFQ. Please try again.");
      setRfqStatus(prev => ({ ...prev, [rfqKey]: null }));
    }
  };

  const sendAllRFQ = async (vendors) => {
    if (!Array.isArray(vendors) || vendors.length === 0) {
      alert("⚠️ No vendors to send RFQ!");
      return;
    }

    const confirmMsg = `Send RFQ to ${vendors.length} vendor(s)?`;
    if (!window.confirm(confirmMsg)) return;

    let successCount = 0;
    let failCount = 0;

    for (const vendor of vendors) {
      const vendorContact = safeValue(vendor.Potential_Buyer_1_Contact_Details);
      const vendorItemId = safeValue(vendor.id);

      if (vendorContact === "—" || vendorItemId === "—") {
        failCount++;
        continue;
      }

      const rfqKey = `${vendor.matchId}-${vendor.id}`;
      setRfqStatus(prev => ({ ...prev, [rfqKey]: "sending" }));

      try {
        const response = await fetch(API_CONFIG.N8N_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            matchID: vendor.matchId,
            customerId: vendor.customerId,
            customerName: vendor.customerName,
            customerEmail: vendor.customerEmail,
            customerWhatsapp: vendor.customerWhatsapp,
            productType: vendor.productNeeded,
            quantity: vendor.totalQuantity,
            vendorItemId: vendorItemId,
            vendorContact: vendorContact,
            vendorEmail: safeValue(vendor.Potential_Buyer_1_Email),
            vendorName: safeValue(vendor.Potential_Buyer_1),
            itemDescription: safeValue(vendor.Item_Description),
            availableQty: safeValue(vendor.Quantity),
            price: safeValue(vendor.Unit_Price),
          }),
        });

        if (response.ok) {
          successCount++;
          setRfqStatus(prev => ({ ...prev, [rfqKey]: "sent" }));
        } else {
          failCount++;
          setRfqStatus(prev => ({ ...prev, [rfqKey]: null }));
        }
      } catch (error) {
        console.error("Error sending RFQ:", error);
        failCount++;
        setRfqStatus(prev => ({ ...prev, [rfqKey]: null }));
      }

      await new Promise(resolve => setTimeout(resolve, 500));
    }

    alert(`✅ RFQ Sending Complete!\n\n👍 Success: ${successCount}\n👎 Failed: ${failCount}`);
    setTimeout(() => {
      setRfqStatus({});
      fetchVendorResponses();
    }, 3000);
  };

  const sendSelectedRFQ = async (vendors) => {
    await sendAllRFQ(vendors);
    setSelectedVendors({});
  };

  const handleViewVendorResponse = useCallback((vendor, vendorResponse) => {
    const matchData = {
      vendorName: safeValue(vendor.Potential_Buyer_1),
      vendorItemId: safeValue(vendor.id),
      product_req: safeValue(vendor.productNeeded),
      model: safeValue(vendor.Item_Description),
      quantity: safeValue(vendor.totalQuantity),
      vendorContact: safeValue(vendor.Potential_Buyer_1_Contact_Details),
      matchID: safeValue(vendor.matchId),
      customerName: safeValue(vendor.customerName),
      customerEmail: safeValue(vendor.customerEmail),
      customerWhatsapp: safeValue(vendor.customerWhatsapp),
    };

    setVendorResponseModal({
      isOpen: true,
      data: vendorResponse || null,
      matchData: matchData,
    });
  }, []);

  const groupedMatchingData = useMemo(() => {
    return matchingData.map((request) => {
      const customerName = safeValue(request.customerName);
      const customerWhatsapp = safeValue(request.customerNumber);
      const productNeeded = safeValue(request.product_req) || "N/A";
      const totalQuantity = safeValue(request.qty);
      const vendorCount = request.vendorCount || 0;
      const rfqCount = request.rfqCount || 0;

      return {
        mainRow: {
          Match_ID: safeValue(request.matchId),
          Customer_Name: customerName,
          Whatsapp_Number: customerWhatsapp,
          Product_Needed: productNeeded,
          Qty_Needed: totalQuantity,
          "RFQ Status": `${rfqCount} / ${vendorCount}`,
        },
        customerName: customerName,
        customerEmail: safeValue(request.customerEmail),
        customerWhatsapp: customerWhatsapp,
        customerAddress: safeValue(request.customerAddress),
        productNeeded: productNeeded,
        totalQuantity: totalQuantity,
        createdAt: safeValue(request.createdAt),
        customerId: safeValue(request.customerId),
        vendorCount: vendorCount,
        rfqCount: rfqCount,
      };
    });
  }, [matchingData]);

  const filteredMatching = useMemo(
    () =>
      groupedMatchingData.filter(
        (item) =>
          (item.customerName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.productNeeded || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
          (item.mainRow.Match_ID || "").toString().includes(searchTerm.toLowerCase())
      ),
    [groupedMatchingData, searchTerm]
  );

  const matchingPrimaryCols = [
    "Match_ID",
    "Customer_Name",
    "Whatsapp_Number",
    "Product_Needed",
    "Qty_Needed",
    "RFQ Status",
  ];

  if (loadingMatching && matchingData.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-16 w-16 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-indigo-700 text-lg font-medium">Loading Matching Data...</p>
        </div>
      </div>
    );
  }

  if (matchingError) {
    return (
      <div className="flex-1 p-4 flex items-start justify-center">
        <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-lg border-2 border-red-200 w-full">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <X className="w-8 h-8 text-red-600" />
            </div>
            <h2 className="text-red-600 text-xl font-bold mb-3">Error Loading Data</h2>
            <p className="text-gray-600 mb-4">{matchingError}</p>
            <button
              onClick={fetchMatchingData}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="p-3 bg-white border-b border-indigo-100">
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by customer name, product, or Match ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border-2 border-indigo-100 rounded-lg text-sm focus:ring-2 focus:ring-indigo-200 focus:border-indigo-400 outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto p-3">
        <div className="bg-white rounded-xl shadow-xl border border-indigo-100 h-full flex flex-col">
          <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 px-4 py-3 text-white rounded-t-xl">
            <h2 className="text-base font-bold">Matching Requests Data</h2>
            <p className="text-indigo-100 text-xs mt-1">
              {filteredMatching.length} request(s) | Click "Vendors" to load vendor data
            </p>
          </div>

          <MatchingTable
            filteredMatching={filteredMatching}
            matchingPrimaryCols={matchingPrimaryCols}
            expandedRow={expandedRow}
            setExpandedRow={setExpandedRow}
            setSelectedBuyer={setSelectedBuyer}
            selectedVendors={selectedVendors}
            setSelectedVendors={setSelectedVendors}
            sendRFQ={sendRFQ}
            sendAllRFQ={sendAllRFQ}
            sendSelectedRFQ={sendSelectedRFQ}
            rfqStatus={rfqStatus}
            handleViewVendorResponse={handleViewVendorResponse}
            newEntries={newEntries}
            vendorResponses={vendorResponses}
            loadingVendors={loadingVendors}
            vendorDataMap={vendorDataMap}
            fetchVendorsForMatch={fetchVendorsForMatch}
            groupedMatchingData={groupedMatchingData}
            fetchVendorResponses={fetchVendorResponses}
          />
        </div>
      </div>

      <CustomerDetailsModal
        selectedBuyer={selectedBuyer}
        onClose={() => setSelectedBuyer(null)}
        onSendAllRFQ={(matchId) => {
          const customerData = groupedMatchingData.find(g => g.mainRow.Match_ID === matchId);
          if (!vendorDataMap[matchId]) {
            fetchVendorsForMatch(matchId, customerData).then(() => {
              const vendors = vendorDataMap[matchId] || [];
              sendAllRFQ(vendors);
            });
          } else {
            sendAllRFQ(vendorDataMap[matchId]);
          }
        }}
      />

      <VendorResponseModal
        isOpen={vendorResponseModal.isOpen}
        onClose={() => setVendorResponseModal({ isOpen: false, data: null, matchData: null })}
        vendorData={vendorResponseModal.data}
        matchData={vendorResponseModal.matchData}
      />
    </>
  );
};

export default MatchingSheet;

