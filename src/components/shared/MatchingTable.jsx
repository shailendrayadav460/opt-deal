import React from "react";
import {
  Package,
  Mail,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  Phone,
  Loader2,
} from "lucide-react";
import { safeValue } from "../../utils/config.jsx";
import { VendorRow } from "./VendorRow.jsx";

export const MatchingTable = React.memo(
  ({
    filteredMatching,
    matchingPrimaryCols,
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
    loadingVendors,
    vendorDataMap,
    fetchVendorsForMatch,
    groupedMatchingData,
    fetchVendorResponses,
  }) => {
    const getCellValue = (row, key) => safeValue(row[key]);
    console.log("vendorResponsesssssss", vendorResponses);

    // const handleVendorButtonClick = async (idx, matchId, group) => {
    //   const isCurrentlyExpanded = expandedRow === idx;

    //   console.log("🔵 Vendor button clicked:", {
    //     idx,
    //     matchId,
    //     isCurrentlyExpanded,
    //   });

    //   if (isCurrentlyExpanded) {
    //     console.log("🔴 Collapsing row");
    //     setExpandedRow(null);
    //   } else {
    //     console.log("🟢 Expanding row");
    //     setExpandedRow(idx);

    //     if (!vendorDataMap[matchId]) {
    //       console.log("🔄 Vendors not loaded, fetching now...");
    //       // await fetchVendorsForMatch(matchId, group);
    //       await fetchVendorsForMatch(matchId, group);
    //       await fetchVendorResponses(matchId);
    //     } else {
    //       console.log("✅ Vendors already loaded");
    //     }
    //   }
    // };

    const handleVendorButtonClick = async (idx, matchId, group) => {
      const isCurrentlyExpanded = expandedRow === idx;

      console.log("🔵 Vendor button clicked:", {
        idx,
        matchId,
        isCurrentlyExpanded,
      });

      if (isCurrentlyExpanded) {
        console.log("🔴 Collapsing row");
        setExpandedRow(null);
        return;
      }

      console.log("🟢 Expanding row");
      setExpandedRow(idx);

      // 1️⃣ Fetch vendors only if not already loaded
      if (!vendorDataMap[matchId]) {
        console.log("🔄 Vendors not loaded, fetching now...");
        await fetchVendorsForMatch(matchId, group);
      } else {
        console.log("✅ Vendors already loaded");
      }

      // 2️⃣ ALWAYS fetch RFQ responses
      console.log("📡 Fetching RFQ responses...");
      await fetchVendorResponses(matchId);
    };

    // Get vendor response for a specific vendor
    // const getVendorResponse = (matchId, vendorId) => {
    //   return vendorResponses.find(
    //     (r) => r.matchId === matchId && r.vendorItemId === vendorId
    //   );
    // };
    const getVendorResponse = (matchId, vendor) => {
      const responses = vendorResponses[matchId] || [];

      const vendorItemId =
        vendor.vendorItemId || vendor.id || vendor.Vendor_Item_Id;

      return responses.find(
        (r) =>
          Number(r.matchId) === Number(matchId) &&
          Number(r.vendorItemId) === Number(vendorItemId)
      );
    };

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
              const row = group.mainRow;
              const matchId = group.mainRow.Match_ID;
              const isExpanded = expandedRow === idx;
              const rowKey = `row-${idx}`;

              const matchingVendors = vendorDataMap[matchId] || [];
              const isLoadingVendors = loadingVendors[matchId];
              const vendorCount = group.vendorCount || 0;

              const selectedVendorsForRow = selectedVendors[rowKey] || [];

            //   const respondedVendors = matchingVendors.filter((v) => {
            //     const response = getVendorResponse(matchId, v.id);
            //     return response && response.responseReceivedAt !== null;
            //   }).length;

            const respondedVendors = Number(group.rfqCount || 0);

              const rfqStatusStyles =
                vendorCount === 0
                  ? "bg-gray-100 text-gray-600"
                  : respondedVendors === vendorCount
                  ? "bg-green-100 text-green-700 ring-2 ring-green-400"
                  : respondedVendors > 0
                  ? "bg-yellow-100 text-yellow-700 ring-2 ring-yellow-400"
                  : "bg-gray-100 text-gray-600";

              const rfqIcon =
                vendorCount === 0 ? (
                  <AlertCircle className="w-3 h-3" />
                ) : respondedVendors === vendorCount ? (
                  <CheckCircle className="w-3 h-3" />
                ) : respondedVendors > 0 ? (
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
                              {respondedVendors}/{vendorCount}
                            </div>
                          ) : col === "Whatsapp_Number" ? (
                            <div className="flex items-center gap-1">
                              <Phone className="w-3 h-3 text-green-600" />
                              <span>{getCellValue(row, col)}</span>
                            </div>
                          ) : (
                            getCellValue(row, col)
                          )}
                        </div>
                      </td>
                    ))}
                    <td className="px-2 py-2">
                      <div className="flex items-center gap-1 flex-wrap">
                        <button
                          onClick={() =>
                            handleVendorButtonClick(idx, matchId, group)
                          }
                          disabled={vendorCount === 0 || isLoadingVendors}
                          className={`min-w-[100px] px-2 py-1 rounded-lg text-[10px] font-bold transition-all whitespace-nowrap flex items-center gap-1 ${
                            vendorCount > 0 && !isLoadingVendors
                              ? "bg-green-600 hover:bg-green-700 text-white shadow-md"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                        >
                          {isLoadingVendors ? (
                            <>
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Loading...
                            </>
                          ) : (
                            <>
                              {isExpanded ? "Hide" : "Vendors"} ({vendorCount})
                            </>
                          )}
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
                              matchId: matchId,
                              vendorCount: vendorCount,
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

                  {isExpanded && (
                    <tr className="bg-gradient-to-r from-indigo-50 to-blue-50">
                      <td
                        colSpan={matchingPrimaryCols.length + 1}
                        className="px-2 py-3"
                      >
                        <div className="bg-white rounded-xl border-2 border-indigo-200 p-3 shadow-lg">
                          {isLoadingVendors ? (
                            <div className="flex items-center justify-center py-8">
                              <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mr-3" />
                              <span className="text-sm text-gray-600">
                                Loading vendors...
                              </span>
                            </div>
                          ) : matchingVendors.length > 0 ? (
                            <>
                              <div className="flex items-center justify-between mb-3">
                                <h4 className="text-xs font-bold text-indigo-800 flex items-center">
                                  <Package className="w-3 h-3 mr-2" />
                                  Matched Vendors ({matchingVendors.length})
                                  <span
                                    className={`ml-2 px-2 py-0.5 rounded-full text-[10px] ${rfqStatusStyles}`}
                                  >
                                    {/* {rfqIcon} Responses: {respondedVendors}/{vendorCount} */}
                                  </span>
                                </h4>
                                <div className="flex gap-2">
                                  <button
                                    onClick={() => {
                                      const selectedList =
                                        matchingVendors.filter((_, vIdx) =>
                                          selectedVendorsForRow.includes(vIdx)
                                        );
                                      sendSelectedRFQ(selectedList, matchId);
                                    }}
                                    disabled={
                                      selectedVendorsForRow.length === 0
                                    }
                                    className={`px-3 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 shadow-md ${
                                      selectedVendorsForRow.length === 0
                                        ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                        : "bg-blue-600 text-white hover:bg-blue-700"
                                    }`}
                                  >
                                    <Mail className="w-3 h-3" />
                                    Send Selected (
                                    {selectedVendorsForRow.length})
                                  </button>
                                  <button
                                    onClick={() =>
                                      sendAllRFQ(matchingVendors, matchId)
                                    }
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
                                  const vendorResponse = getVendorResponse(
                                    matchId,
                                    vendor
                                  );
                                  const rfqKey = `${matchId}-${vendor.id}`;

                                  return (
                                    <VendorRow
                                      key={rfqKey}
                                      vendor={{ ...vendor, matchId }}
                                      onSendRFQ={(v) => sendRFQ(v, matchId)}
                                      rfqStatus={rfqStatus}
                                      onViewResponse={(v) =>
                                        handleViewVendorResponse(
                                          v,
                                          vendorResponse,
                                          matchId
                                        )
                                      }
                                      isSelected={isSelected}
                                      vendorResponse={vendorResponse}
                                      matchId={matchId}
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
                            </>
                          ) : (
                            <div className="text-center py-8 text-gray-500">
                              <Package className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                              <p className="text-sm">
                                No vendors found for Match ID {matchId}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                API returned empty products array
                              </p>
                            </div>
                          )}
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
