import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  Search,
  Package,
  X,
  Mail,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  User,
  Phone,
  Send,
  DollarSign,
} from "lucide-react";
import CONFIG from "../utils/config.jsx";
import { safeValue, getFieldValue } from "../utils/config.jsx";

const VendorRow = React.memo(
  ({
    vendor,
    onSendRFQ,
    rfqStatus,
    onViewResponse,
    isSelected,
    onToggleSelect,
    vendorResponse,
  }) => {
    const rfqKey = `${vendor.matchId}-${vendor.id}`;
    const status = rfqStatus[rfqKey];

    // ✅ FIXED: Check if vendor has REAL response from API based on exact API structure
    const hasResponse =
      vendorResponse &&
      (vendorResponse.status === "YES" ||
        vendorResponse.status === "1" ||
        vendorResponse.status === "0" ||
        vendorResponse.status === "NO" ||
        vendorResponse.bestPrice !== null ||
        vendorResponse.responseReceivedAt !== null);

    // ✅ FIXED: Determine if response is positive (available)
    const isPositiveResponse =
      vendorResponse &&
      (vendorResponse.status === "YES" || vendorResponse.status === "1");

    const vendorName = safeValue(vendor.Potential_Buyer_1);
    const itemDescription = safeValue(vendor.Item_Description);
    const availableQty = safeValue(vendor.Quantity);
    const uqc = safeValue(vendor.UQC);
    const price = safeValue(vendor.Unit_Price);
    const vendorItemId = safeValue(vendor.id);

    return (
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between p-3 rounded-xl border-2 transition-all gap-3 ${
          isPositiveResponse
            ? "bg-green-50 border-green-400 hover:border-green-500 hover:shadow-xl"
            : hasResponse
            ? "bg-red-50 border-red-400 hover:border-red-500 hover:shadow-lg"
            : "bg-gray-50 border-gray-200 hover:border-indigo-300 hover:shadow-md"
        }`}
      >
        <div className="flex items-center gap-3 flex-1">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
          />

          {/* ✅ FIXED: Response indicator icon */}
          {isPositiveResponse && (
            <div className="flex-shrink-0">
              <CheckCircle className="w-5 h-5 text-green-600 animate-pulse" />
            </div>
          )}
          {hasResponse && !isPositiveResponse && (
            <div className="flex-shrink-0">
              <AlertCircle className="w-5 h-5 text-red-600 animate-pulse" />
            </div>
          )}

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div>
              <span className="text-[10px] text-gray-500 block font-semibold mb-1">
                Vendor Item ID
              </span>
              <span className="font-bold text-indigo-600 text-[11px]">
                {vendorItemId}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block font-semibold mb-1">
                Vendor
              </span>
              <span className="font-bold text-gray-800">{vendorName}</span>
            </div>
            <div className="sm:col-span-2 lg:col-span-1">
              <span className="text-[10px] text-gray-500 block font-semibold mb-1">
                Item
              </span>
              <span className="text-gray-700 line-clamp-2">
                {itemDescription}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block font-semibold mb-1">
                Available Qty
              </span>
              <span className="text-gray-800 font-medium">
                {availableQty} {uqc}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-gray-500 block font-semibold mb-1">
                Price
              </span>
              <span className="text-green-700 font-bold text-sm">₹{price}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => onSendRFQ(vendor, rfqKey)}
            disabled={status === "sending" || status === "sent"}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-md whitespace-nowrap ${
              status === "sent"
                ? "bg-green-100 text-green-700 border-2 border-green-400"
                : status === "sending"
                ? "bg-yellow-100 text-yellow-700 border-2 border-yellow-400"
                : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg transform hover:scale-105"
            }`}
          >
            {status === "sent" ? (
              <>✅ RFQ Sent</>
            ) : status === "sending" ? (
              <>
                <div className="w-3 h-3 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="w-3 h-3" />
                Send RFQ
              </>
            )}
          </button>

          <button
            onClick={() => onViewResponse(vendor, vendorResponse)}
            className={`px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2 whitespace-nowrap ${
              isPositiveResponse
                ? "bg-green-600 text-white hover:bg-green-700 ring-2 ring-green-400"
                : hasResponse
                ? "bg-red-600 text-white hover:bg-red-700 ring-2 ring-red-400"
                : "bg-purple-600 text-white hover:bg-purple-700"
            }`}
          >
            {isPositiveResponse ? (
              <>
                <CheckCircle className="w-4 h-4 animate-pulse" />✅ Available
              </>
            ) : hasResponse ? (
              <>
                <AlertCircle className="w-4 h-4 animate-pulse" />❌ Not
                Available
              </>
            ) : (
              <>
                <Eye className="w-3 h-3" />
                Response
              </>
            )}
          </button>
        </div>
      </div>
    );
  }
);

const MatchingTable = React.memo(
  ({
    filteredMatching,
    matchingPrimaryCols,
    getRFQStatusForGroup,
    expandedRow,
    setExpandedRow,
    setSelectedBuyer,
    selectedVendors,
    setSelectedVendors,
    sendRFQ,
    sendAllRFQ,
    sendSelectedRFQ,
    rfqStatus,
    handleViewVendorResponse,
    newEntries,
    vendorResponses,
  }) => {

    console.log("Rendering MatchingTable with filteredMatchingggggggggggg:", filteredMatching);
    
    const getCellValue = (row, key) => safeValue(row[key]);

    return (
      <div className="overflow-auto flex-1">
        <table className="w-full">
          <thead className="bg-indigo-50 border-b-2 border-indigo-200 sticky top-0">
            <tr>
              {matchingPrimaryCols.map((col) => (
                <th
                  key={col}
                  className="px-2 py-2 text-left font-bold text-indigo-700 uppercase tracking-wide text-[10px] whitespace-nowrap"
                >
                  {col.replace(/_/g, " ")}
                </th>
              ))}
              <th className="px-2 py-2 text-left font-bold text-indigo-700 uppercase tracking-wide text-[10px] whitespace-nowrap">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredMatching.map((group, idx) => {
              console.log("Rendering group idx:", idx, group);
              const row = group.mainRow;
              const matchingVendors = group.vendors;
              const isExpanded = expandedRow === idx;
              const rowKey = `row-${idx}`;
              const selectedVendorsForRow = selectedVendors[rowKey] || [];
              const rfqStats = getRFQStatusForGroup(
                matchingVendors,
                vendorResponses
              );

              const rfqStatusStyles =
                rfqStats.total === 0
                  ? "bg-gray-100 text-gray-600"
                  : rfqStats.responded === rfqStats.total
                  ? "bg-green-100 text-green-700 ring-2 ring-green-400"
                  : rfqStats.responded > 0
                  ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-400"
                  : "bg-gray-100 text-gray-600";

              const rfqIcon =
                rfqStats.total === 0 ? (
                  <AlertCircle className="w-3 h-3" />
                ) : rfqStats.responded === rfqStats.total ? (
                  <CheckCircle className="w-3 h-3" />
                ) : rfqStats.responded > 0 ? (
                  <Clock className="w-3 h-3 animate-pulse" />
                ) : (
                  <AlertCircle className="w-3 h-3" />
                );
              return (
                <React.Fragment key={idx}>
                  <tr
                    className={`hover:bg-indigo-50 transition-colors ${
                      newEntries.has(idx) ? "bg-green-100 animate-pulse" : ""
                    }`}
                  >
                    {matchingPrimaryCols.map((col) => (
                      <td
                        key={col}
                        className="px-2 py-2 text-[11px] text-gray-800 whitespace-nowrap"
                      >
                        <div
                          className="max-w-[120px] truncate"
                          title={getCellValue(row, col)}
                        >
                          {col === "RFQ Status" ? (
                            <div
                              className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-bold ${rfqStatusStyles}`}
                            >
                              {rfqIcon}
                              {rfqStats.responded}/{rfqStats.total}
                            </div>
                          ) : col === "Whatsapp_Number" ? (
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-green-600" />
                              <span>{getCellValue(row, col) || "—"}</span>
                            </div>
                          ) : (
                            getCellValue(row, col) || "—"
                          )}
                        </div>
                      </td>
                    ))}
                    <td className="px-2 py-2">
                      <div className="flex items-center gap-1 flex-wrap">
                        <button
                          onClick={() =>
                            setExpandedRow(isExpanded ? null : idx)
                          }
                          className={`min-w-[100px] px-2 py-1 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap ${
                            matchingVendors.length > 0
                              ? "bg-green-600 hover:bg-green-700 text-white shadow-md"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                          disabled={matchingVendors.length === 0}
                        >
                          {isExpanded ? "Hide" : "Vendors"} (
                          {matchingVendors.length})
                          {console.log("!!!!!!!!!!!", matchingVendors)}
                        </button>
                        <button
                          onClick={() =>
                            setSelectedBuyer({
                              customerName: group.customerName,
                              customerEmail: group.customerEmail,
                              customerAddress: group.customerAddress,
                              customerWhatsapp: group.customerWhatsapp,
                              product: group.productNeeded,
                              totalQuantity: group.totalQuantity,
                              createdAt: group.createdAt,
                              matchingVendors: matchingVendors,
                            })
                          }
                          className="min-w-[100px] px-2 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 text-[10px] font-bold flex items-center justify-center gap-1 whitespace-nowrap"
                        >
                          <Eye className="w-3 h-3" />
                          Details
                        </button>
                      </div>
                    </td>
                  </tr>

                  {isExpanded && matchingVendors.length > 0 && (
                    <tr className="bg-gradient-to-r from-indigo-50 to-blue-50">
                      <td
                        colSpan={matchingPrimaryCols.length + 1}
                        className="px-2 py-3"
                      >
                        <div className="bg-white rounded-xl border-2 border-indigo-200 p-3 shadow-lg">
                          <div className="flex items-center justify-between mb-3">
                            <h4 className="text-xs font-bold text-indigo-800 flex items-center">
                              <Package className="w-3 h-3 mr-2" />
                              Matched Product-Vendor Items (
                              {matchingVendors.length}) -
                              <span
                                className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${rfqStatusStyles}`}
                              >
                                {rfqIcon} Responses: {rfqStats.responded}/
                                {rfqStats.total}
                              </span>
                            </h4>
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  const selectedList = matchingVendors.filter(
                                    (_, vIdx) =>
                                      selectedVendorsForRow.includes(vIdx)
                                  );
                                  sendSelectedRFQ(selectedList);
                                }}
                                disabled={selectedVendorsForRow.length === 0}
                                className={`px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-md ${
                                  selectedVendorsForRow.length === 0
                                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                    : "bg-blue-600 text-white hover:bg-blue-700"
                                }`}
                              >
                                <Mail className="w-3 h-3" />
                                Send Selected ({selectedVendorsForRow.length})
                              </button>
                              <button
                                onClick={() => sendAllRFQ(matchingVendors)}
                                className="px-3 py-1 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-[10px] font-bold flex items-center gap-1 shadow-md"
                              >
                                <Mail className="w-3 h-3" />
                                Send All RFQ
                              </button>
                            </div>
                          </div>
                          <div className="space-y-2 max-h-[500px] overflow-y-auto">
                            {matchingVendors.map((vendor, vIdx) => {
                              const isSelected =
                                selectedVendorsForRow.includes(vIdx);

                              // ✅ FIXED: Get real vendor response from API using correct matching
                              const vendorResponse = vendorResponses.find(
                                (r) =>
                                  r.matchId === vendor.matchId &&
                                  r.vendorItemId === vendor.id
                              );

                              return (
                                <VendorRow
                                  key={`${vendor.matchId}-${vendor.id}-${vIdx}`}
                                  vendor={vendor}
                                  onSendRFQ={sendRFQ}
                                  rfqStatus={rfqStatus}
                                  onViewResponse={handleViewVendorResponse}
                                  isSelected={isSelected}
                                  vendorResponse={vendorResponse}
                                  onToggleSelect={() => {
                                    setSelectedVendors((prev) => {
                                      const current = prev[rowKey] || [];
                                      const updated = isSelected
                                        ? current.filter((i) => i !== vIdx)
                                        : [...current, vIdx];
                                      return { ...prev, [rowKey]: updated };
                                    });
                                  }}
                                />
                              );
                            })}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>

        {filteredMatching.length === 0 && (
          <div className="text-center py-16">
            <Package className="w-20 h-20 text-indigo-200 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-400 mb-2">
              No Data Found
            </h3>
            <p className="text-gray-500">
              Try clearing filters or check the API connection.
            </p>
          </div>
        )}
      </div>
    );
  }
);

const VendorResponseModal = React.memo(
  ({ isOpen, onClose, vendorData, matchData }) => {
    const [offerPrice, setOfferPrice] = useState("");
    const [sendingOffer, setSendingOffer] = useState(false);

    if (!isOpen) return null;

    // ✅ FIXED: Using real API response data with exact column names from RFQ API
    const hasResponse =
      vendorData &&
      (vendorData.status === "YES" ||
        vendorData.status === "1" ||
        vendorData.status === "0" ||
        vendorData.status === "NO" ||
        vendorData.bestPrice !== null ||
        vendorData.responseReceivedAt !== null);

    const isAvailable =
      vendorData && (vendorData.status === "YES" || vendorData.status === "1");

    // ✅ FIXED: Map to exact API columns with fallback to matchData
    const rfqId = safeValue(vendorData?.rfqId);
    const matchId =
      safeValue(vendorData?.matchId) !== "—"
        ? safeValue(vendorData?.matchId)
        : safeValue(matchData?.matchID);
    const vendorItemId =
      safeValue(vendorData?.vendorItemId) !== "—"
        ? safeValue(vendorData?.vendorItemId)
        : safeValue(matchData?.vendorItemId);
    const vendorName =
      safeValue(vendorData?.vendorName) !== "—"
        ? safeValue(vendorData?.vendorName)
        : safeValue(matchData?.vendorName);
    const vendorContact =
      safeValue(vendorData?.vendorContact) !== "—"
        ? safeValue(vendorData?.vendorContact)
        : safeValue(matchData?.vendorContact);
    const productReq =
      safeValue(vendorData?.ProductReq) !== "—"
        ? safeValue(vendorData?.ProductReq)
        : safeValue(matchData?.product_req);
    const status = safeValue(vendorData?.status);
    const statusText =
      safeValue(vendorData?.statusText) ||
      (hasResponse
        ? isAvailable
          ? "Available"
          : "Not Available"
        : "Pending Response");
    const currentAvailability = safeValue(vendorData?.currentAvailability);
    const location = safeValue(vendorData?.location);
    const quantity = safeValue(vendorData?.quantity);
    const bestPrice = safeValue(vendorData?.bestPrice);
    const rfqSentAt = vendorData?.rfqSentAt
      ? new Date(vendorData.rfqSentAt).toLocaleString()
      : "—";
    const responseReceivedAt = vendorData?.responseReceivedAt
      ? new Date(vendorData.responseReceivedAt).toLocaleString()
      : "—";

    const handleSendOffer = async () => {
      if (!offerPrice || offerPrice <= 0) {
        alert("⚠️ Please enter a valid price!");
        return;
      }

      if (!matchData?.customerWhatsapp || matchData.customerWhatsapp === "—") {
        alert("⚠️ Customer WhatsApp number not available!");
        return;
      }

      const confirmMsg = `Send offer to customer?\n\nCustomer: ${matchData.customerName}\nProduct: ${productReq}\nOffer Price: ₹${offerPrice}\nVendor Price: ₹${bestPrice}`;

      if (!window.confirm(confirmMsg)) return;

      setSendingOffer(true);

      try {
        const response = await fetch(CONFIG.N8N_CUSTOMER_OFFER_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            matchID: matchId,
            customerName: matchData.customerName,
            customerWhatsapp: matchData.customerWhatsapp,
            customerEmail: matchData.customerEmail,
            product: productReq,
            quantity: matchData.quantity,
            vendorName: vendorName,
            vendorPrice: bestPrice,
            offerPrice: offerPrice,
            availableQty: quantity,
            canDeliver:
              currentAvailability !== "N/A" && currentAvailability !== "—"
                ? "YES"
                : "NO",
            location: location,
          }),
        });

        if (response.ok) {
          alert(
            `✅ Offer Sent Successfully!\n\nCustomer: ${matchData.customerName}\nOffer Price: ₹${offerPrice}\nSent to: ${matchData.customerWhatsapp}`
          );
          setOfferPrice("");
          onClose();
        } else {
          throw new Error("Failed to send offer");
        }
      } catch (error) {
        console.error("Error sending offer:", error);
        alert("❌ Failed to send offer. Please try again.");
      } finally {
        setSendingOffer(false);
      }
    };

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
        <div className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl border-2 border-indigo-200 overflow-hidden max-h-[90vh] flex flex-col">
          <div className="sticky top-0 z-10 flex items-center justify-between p-4 md:p-6 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-3">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold">
                  Vendor Response Details
                </h3>
                <p className="text-xs text-indigo-100">{vendorName}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            {/* RFQ Request Details */}
            <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-indigo-200">
              <h4 className="text-sm font-bold text-indigo-800 mb-3 flex items-center">
                <Mail className="w-4 h-4 mr-2" />
                RFQ Request Details
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                {rfqId !== "—" && (
                  <div>
                    <span className="text-xs text-gray-600 block mb-1">
                      RFQ ID
                    </span>
                    <span className="font-semibold text-gray-900">{rfqId}</span>
                  </div>
                )}
                <div>
                  <span className="text-xs text-gray-600 block mb-1">
                    Match ID
                  </span>
                  <span className="font-semibold text-gray-900">{matchId}</span>
                </div>
                <div>
                  <span className="text-xs text-gray-600 block mb-1">
                    Vendor Item ID
                  </span>
                  <span className="font-semibold text-indigo-600">
                    {vendorItemId}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-gray-600 block mb-1">
                    Customer
                  </span>
                  <span className="font-semibold text-gray-900">
                    {safeValue(matchData?.customerName)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-gray-600 block mb-1">
                    Product Required
                  </span>
                  <span className="font-semibold text-gray-900">
                    {productReq}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-gray-600 block mb-1">
                    Quantity Needed
                  </span>
                  <span className="font-semibold text-gray-900">
                    {safeValue(matchData?.quantity)}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-gray-600 block mb-1">
                    Vendor Name
                  </span>
                  <span className="font-semibold text-gray-900">
                    {vendorName}
                  </span>
                </div>
                {vendorContact !== "—" && (
                  <div>
                    <span className="text-xs text-gray-600 block mb-1">
                      Vendor Contact
                    </span>
                    <span className="font-semibold text-gray-900">
                      {vendorContact}
                    </span>
                  </div>
                )}
                {rfqSentAt !== "—" && (
                  <div>
                    <span className="text-xs text-gray-600 block mb-1">
                      RFQ Sent At
                    </span>
                    <span className="font-semibold text-gray-900 text-xs">
                      {rfqSentAt}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {hasResponse ? (
              <div className="space-y-4">
                {/* Response Status Card */}
                <div
                  className={`p-4 rounded-xl border-2 ${
                    isAvailable
                      ? "bg-green-50 border-green-300"
                      : "bg-red-50 border-red-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      {isAvailable ? (
                        <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                      )}
                      <span
                        className={`font-bold text-sm ${
                          isAvailable ? "text-green-700" : "text-red-700"
                        }`}
                      >
                        {statusText}
                      </span>
                    </div>
                    <span className="text-xs text-gray-600">
                      {responseReceivedAt}
                    </span>
                  </div>

                  {isAvailable && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      <div className="p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-xs text-gray-600 mb-1">
                          Vendor Price
                        </div>
                        <div className="text-xl font-bold text-green-600">
                          {bestPrice !== "—" ? `₹${bestPrice}` : "—"}
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-xs text-gray-600 mb-1">
                          Available Quantity
                        </div>
                        <div className="text-xl font-bold text-indigo-600">
                          {quantity}
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-xs text-gray-600 mb-1">
                          Availability
                        </div>
                        <div className="text-sm font-bold text-gray-700">
                          {currentAvailability}
                        </div>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-gray-200">
                        <div className="text-xs text-gray-600 mb-1">
                          Location
                        </div>
                        <div className="text-base font-bold text-gray-700">
                          {location}
                        </div>
                      </div>
                    </div>
                  )}

                  {!isAvailable && hasResponse && (
                    <div className="mt-3 p-3 bg-white rounded-lg border border-red-200">
                      <p className="text-sm text-red-700 font-semibold">
                        Product is currently not available from this vendor.
                      </p>
                    </div>
                  )}
                </div>

                {/* Response Metadata */}
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200">
                  <h4 className="text-sm font-bold text-gray-800 mb-3">
                    Response Information
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    {status !== "—" && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Status:</span>
                        <span
                          className={`font-semibold ${
                            isAvailable ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {status}
                        </span>
                      </div>
                    )}

                    {rfqId !== "—" && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">RFQ ID:</span>
                        <span className="font-semibold text-gray-900">
                          {rfqId}
                        </span>
                      </div>
                    )}
                    {responseReceivedAt !== "—" && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Response Time:</span>
                        <span className="font-semibold text-gray-900 text-xs">
                          {responseReceivedAt}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Send Offer Section - Only for available products */}
                {/* {isAvailable && bestPrice !== '—' && (
                <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border-2 border-indigo-200">
                  <h4 className="text-sm font-bold text-indigo-800 mb-3 flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Send Offer to Customer
                  </h4>
                  <div className="bg-white p-4 rounded-lg border border-orange-200 mb-3">
                    <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                      <div>
                        <span className="text-gray-600">Vendor Price:</span>
                        <span className="ml-2 font-bold text-green-600">₹{bestPrice}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Available Qty:</span>
                        <span className="ml-2 font-bold text-indigo-600">{quantity}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Customer:</span>
                        <span className="ml-2 font-bold text-gray-900">{safeValue(matchData?.customerName)}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Location:</span>
                        <span className="ml-2 font-bold text-gray-900">{location}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-gray-700">
                        Enter Your Offer Price (₹)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-bold">₹</span>
                        <input
                          type="number"
                          value={offerPrice}
                          onChange={(e) => setOfferPrice(e.target.value)}
                          placeholder="Enter price..."
                          className="w-full pl-8 pr-4 py-2 border-2 border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none text-sm font-semibold"
                        />
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={handleSendOffer}
                    disabled={sendingOffer || !offerPrice}
                    className={`w-full py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 transition-all ${sendingOffer || !offerPrice
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white hover:from-indigo-600 hover:to-indigo-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                      }`}
                  >
                    {sendingOffer ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending Offer...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Offer to Customer via WhatsApp
                      </>
                    )}
                  </button>
                  <p className="text-xs text-indigo-800 mt-2 text-center">
                    Offer will be sent to: {safeValue(matchData?.customerWhatsapp)}
                  </p>
                </div>
              )} */}
              </div>
            ) : (
              <div className="p-8 text-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <h4 className="text-lg font-bold text-gray-700 mb-2">
                  Awaiting Vendor Response
                </h4>
                {rfqSentAt !== "—" && (
                  <p className="text-sm text-gray-600 mb-2">
                    RFQ sent at: {rfqSentAt}
                  </p>
                )}
                <p className="text-sm text-gray-600">
                  The vendor has been notified via WhatsApp. Response will
                  appear here once received.
                </p>
              </div>
            )}
          </div>

          <div className="sticky bottom-0 p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold text-sm transition-all"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }
);

const CustomerDetailsModal = React.memo(
  ({ selectedBuyer, onClose, onSendAllRFQ }) => {
    if (!selectedBuyer) return null;

    const {
      customerName,
      customerWhatsapp,
      customerEmail,
      product,
      totalQuantity,
      createdAt,
      matchingVendors,
    } = selectedBuyer;

    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
        <div className="relative max-w-4xl w-full bg-white rounded-2xl shadow-2xl border-2 border-indigo-200 overflow-hidden max-h-[90vh] flex flex-col">
          <div className="sticky top-0 flex items-center justify-between p-4 md:p-6 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mr-3">
                <User className="w-5 h-5" />
              </div>
              <h3 className="text-lg md:text-xl font-bold">
                Customer Request Details
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white hover:bg-opacity-20"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                <div className="text-xs text-indigo-700 font-bold mb-2">
                  Date & Time
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {safeValue(createdAt)}
                </div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                <div className="text-xs text-indigo-700 font-bold mb-2">
                  Customer Name
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {safeValue(customerName)}
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border-2 border-green-300">
                <div className="text-xs text-green-700 font-bold mb-2 flex items-center">
                  <Phone className="w-3 h-3 mr-1" />
                  WhatsApp Number
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {safeValue(customerWhatsapp)}
                </div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                <div className="text-xs text-indigo-700 font-bold mb-2">
                  Email
                </div>
                <div className="text-sm font-semibold text-gray-900 break-all">
                  {safeValue(customerEmail)}
                </div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200 md:col-span-2">
                <div className="text-xs text-indigo-700 font-bold mb-2">
                  Product Needed (Product_Req)
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {safeValue(product)}
                </div>
              </div>
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-200">
                <div className="text-xs text-indigo-700 font-bold mb-2">
                  Total Quantity Needed
                </div>
                <div className="text-sm font-semibold text-gray-900">
                  {safeValue(totalQuantity)}
                </div>
              </div>
            </div>

            {matchingVendors && matchingVendors.length > 0 && (
              <div className="mt-6 p-4 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl border-2 border-orange-200">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="text-sm font-bold text-orange-800">
                      Send RFQ to All Vendors
                    </h4>
                    <p className="text-xs text-orange-600 mt-1">
                      {matchingVendors.length} product-vendor match(es)
                      available
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      onSendAllRFQ(matchingVendors);
                      onClose();
                    }}
                    className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm font-bold flex items-center gap-2 shadow-lg"
                  >
                    <Mail className="w-4 h-4" />
                    Send All RFQ
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="sticky bottom-0 p-4 bg-gray-50 border-t flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 font-semibold text-sm"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }
);

// --- Main Component ---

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
  const [vendorResponses, setVendorResponses] = useState([]);

  // ✅ FIXED: Fetch Vendor Responses from API with proper data extraction
  const fetchVendorResponses = useCallback(async () => {
    try {
      const response = await fetch(
        "https://opt2dealapi.opt2deal.com/api/rfq/all",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "true",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch vendor responses");
      }

      const result = await response.json();

      // ✅ FIXED: Extract data array from API response
      const responsesData = result?.data || [];

      console.log("✅ Fetched Vendor Responses:", responsesData);

      setVendorResponses(responsesData);
    } catch (err) {
      console.error("❌ Error fetching vendor responses:", err);
    }
  }, []);

  // Data Fetching
  const fetchMatchingData = useCallback(async () => {
    if (!CONFIG.MATCHING_API_URL) {
      setMatchingError("Configuration Error: MATCHING_API_URL not set");
      setLoadingMatching(false);
      return;
    }

    setLoadingMatching(true);
    setMatchingError("");

    try {
      const response = await fetch(CONFIG.MATCHING_API_URL, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      // console.log("@@@@@@@@@@@@@", response);

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Failed to fetch data: ${response.status} ${response.statusText}. Response: ${errorText}`
        );
      }

      const data = await response.json();
      const newMatchingData = data?.data || data || [];

      const reversedData = newMatchingData;

      if (
        matchingData.length > 0 &&
        reversedData.length > matchingData.length
      ) {
        const newCount = reversedData.length - matchingData.length;
        const newIds = new Set();
        for (let i = 0; i < newCount; i++) {
          newIds.add(i);
        }
        setNewEntries(newIds);
        setTimeout(() => setNewEntries(new Set()), 5000);
      }

      setMatchingData(reversedData);
      setLoadingMatching(false);
    } catch (err) {
      console.error(err);
      setMatchingError(
        "Failed to load data. Ensure API is running and URL is correct. Error: " +
          err.message
      );
      setLoadingMatching(false);
    }
  }, [matchingData.length]);

  useEffect(() => {
    fetchMatchingData();
    fetchVendorResponses();

    const interval = setInterval(() => {
      fetchMatchingData();
      fetchVendorResponses();
    }, 30000);

    return () => clearInterval(interval);
  }, [fetchMatchingData, fetchVendorResponses]);

  // --- RFQ Logic ---
  const sendRFQ = async (vendor, rfqKey) => {
    if (!CONFIG.N8N_WEBHOOK_URL) {
      alert("⚠️ Configuration Error: Webhook URL not configured!");
      return;
    }

    const vendorContact = safeValue(vendor.Potential_Buyer_1_Contact_Details);
    if (vendorContact === "—" || vendorContact === "Null") {
      alert("⚠️ Vendor contact number not available!");
      return;
    }

    const vendorItemId = safeValue(vendor.id);
    if (vendorItemId === "—" || vendorItemId === "Null") {
      alert("⚠️ Vendor Item ID not available!");
      return;
    }

    setRfqStatus((prev) => ({ ...prev, [rfqKey]: "sending" }));

    try {
      const response = await fetch(CONFIG.N8N_WEBHOOK_URL, {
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
        setRfqStatus((prev) => ({ ...prev, [rfqKey]: "sent" }));
        alert(
          `✅ RFQ Sent Successfully!\n\nMatch ID: ${vendor.matchId}\nVendor Item ID: ${vendorItemId}\nTo: ${vendor.Potential_Buyer_1}\nContact: ${vendorContact}\n\nProduct: ${vendor.Item_Description}\nQuantity: ${vendor.Quantity}`
        );

        setTimeout(() => {
          setRfqStatus((prev) => ({ ...prev, [rfqKey]: null }));
          fetchVendorResponses();
        }, 3000);
      } else {
        throw new Error("Failed to send RFQ");
      }
    } catch (error) {
      console.error("Error sending RFQ:", error);
      alert("❌ Failed to send RFQ. Please try again.");
      setRfqStatus((prev) => ({ ...prev, [rfqKey]: null }));
    }
  };

  const sendAllRFQ = async (vendors) => {
    if (!CONFIG.N8N_WEBHOOK_URL) {
      alert("⚠️ Configuration Error: Webhook URL not configured!");
      return;
    }

    if (vendors.length === 0) {
      alert("⚠️ No vendors found!");
      return;
    }

    const firstVendor = vendors[0];
    const confirmMsg = `Send RFQ to ${vendors.length} vendor(s)?\n\nCustomer: ${firstVendor.customerName}\nProduct: ${firstVendor.productNeeded}\nTotal Qty: ${firstVendor.totalQuantity}`;
    if (!window.confirm(confirmMsg)) return;

    let successCount = 0;
    let failCount = 0;

    for (const vendor of vendors) {
      const vendorContact = safeValue(vendor.Potential_Buyer_1_Contact_Details);
      const vendorItemId = safeValue(vendor.id);

      if (
        vendorContact === "—" ||
        vendorContact === "Null" ||
        vendorItemId === "—" ||
        vendorItemId === "Null"
      ) {
        failCount++;
        continue;
      }

      const rfqKey = `${vendor.matchId}-${vendor.id}`;
      setRfqStatus((prev) => ({ ...prev, [rfqKey]: "sending" }));

      try {
        const response = await fetch(CONFIG.N8N_WEBHOOK_URL, {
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
          setRfqStatus((prev) => ({ ...prev, [rfqKey]: "sent" }));
        } else {
          failCount++;
          setRfqStatus((prev) => ({ ...prev, [rfqKey]: null }));
        }
      } catch (error) {
        console.error("Error sending RFQ to:", vendor.Potential_Buyer_1, error);
        failCount++;
        setRfqStatus((prev) => ({ ...prev, [rfqKey]: null }));
      }

      await new Promise((resolve) => setTimeout(resolve, 500));
    }

    alert(
      `✅ RFQ Sending Complete!\n\n👍 Success: ${successCount}\n👎 Failed: ${failCount}`
    );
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

  // Grouping and Filtering
  const groupedMatchingData = useMemo(() => {
    console.log("Grouping matching data@@@@@@@@", matchingData);
    return matchingData.map((request) => {
      const customerName = safeValue(request.customerName);
      const customerWhatsapp = safeValue(request.customerNumber);
      const productNeeded = safeValue(request.product_req) || "N/A";
      const totalQuantity = safeValue(request.qty);

      const vendors = (request.products || []).map((productMatch) => ({
        ...productMatch,
        matchId: request.matchId,
        customerId: request.customerId,
        customerName: customerName,
        customerEmail: safeValue(request.customerEmail),
        customerWhatsapp: customerWhatsapp,
        productNeeded: productNeeded,
        totalQuantity: totalQuantity,
      }));

      return {
        mainRow: {
          Match_ID: safeValue(request.matchId),
          Customer_Name: customerName,
          Whatsapp_Number: customerWhatsapp,
          Product_Needed: productNeeded,
          Qty_Needed: totalQuantity,
          "RFQ Status": "0/0",
        },
        vendors: vendors,
        customerName: customerName,
        customerEmail: safeValue(request.customerEmail),
        customerWhatsapp: customerWhatsapp,
        productNeeded: productNeeded,
        totalQuantity: totalQuantity,
        createdAt: safeValue(request.createdAt),
      };
    });
  }, [matchingData]);

  const filteredMatching = useMemo(
    () =>
      groupedMatchingData.filter(
        (item) =>
          (item.customerName || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (item.productNeeded || "")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          (item.mainRow.Match_ID || "")
            .toString()
            .includes(searchTerm.toLowerCase()) ||
          item.vendors.some((v) =>
            (v.Potential_Buyer_1 || "")
              .toLowerCase()
              .includes(searchTerm.toLowerCase())
          )
      ),
    [groupedMatchingData, searchTerm]
  );

  // ✅ FIXED: getRFQStatusForGroup with proper status checking
  const getRFQStatusForGroup = useCallback((vendors, responses) => {
    const totalVendors = vendors.length;
    const respondedVendors = vendors.filter((v) => {
      const response = responses.find(
        (r) => r.matchId === v.matchId && r.vendorItemId === v.id
      );
      return (
        response &&
        (response.status === "YES" ||
          response.status === "1" ||
          response.status === "0" ||
          response.status === "NO" ||
          response.bestPrice !== null ||
          response.responseReceivedAt !== null)
      );
    }).length;
    return { total: totalVendors, responded: respondedVendors };
  }, []);

  const matchingPrimaryCols = [
    "Match_ID",
    "Customer_Name",
    "Whatsapp_Number",
    "Product_Needed",
    "Qty_Needed",
    "RFQ Status",
  ];

  // --- Render Logic ---
  if (loadingMatching && matchingData.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-16 w-16 border-4 border-indigo-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-indigo-700 text-lg font-medium">
            Loading Matching Data...
          </p>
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
            <h2 className="text-red-600 text-xl font-bold mb-3">
              Error Loading Matching Data
            </h2>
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
              {filteredMatching.length} request(s) | View vendors and send RFQ
              via WhatsApp
            </p>
          </div>

          <MatchingTable
            filteredMatching={filteredMatching}
            matchingPrimaryCols={matchingPrimaryCols}
            getRFQStatusForGroup={getRFQStatusForGroup}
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
          />
        </div>
      </div>

      <CustomerDetailsModal
        selectedBuyer={selectedBuyer}
        onClose={() => setSelectedBuyer(null)}
        onSendAllRFQ={sendAllRFQ}
      />

      <VendorResponseModal
        isOpen={vendorResponseModal.isOpen}
        onClose={() =>
          setVendorResponseModal({ isOpen: false, data: null, matchData: null })
        }
        vendorData={vendorResponseModal.data}
        matchData={vendorResponseModal.matchData}
      />
    </>
  );
};

export default MatchingSheet;
