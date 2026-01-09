import React from "react";
import {
  Mail,
  Eye,
  CheckCircle,
  AlertCircle,
  Clock,
} from "lucide-react";
import { safeValue } from "../../utils/config.jsx";

export const VendorRow = React.memo(
  ({
    vendor,
    onSendRFQ,
    rfqStatus,
    onViewResponse,
    isSelected,
    onToggleSelect,
    vendorResponse,
    matchId,
  }) => {
    const rfqKey = `${matchId}-${vendor.id}`;
    const status = rfqStatus[rfqKey];

    // ---- RFQ STATUS LOGIC (FINAL & CORRECT) ----
    const hasResponse =
      vendorResponse && vendorResponse.responseReceivedAt !== null;

    const isPositiveResponse =
      vendorResponse && vendorResponse.status === "YES";

    const isNegativeResponse =
      vendorResponse && vendorResponse.status === "NO";

    const isPendingResponse =
      vendorResponse && vendorResponse.status === "pending";

    // Disable sending RFQ if already sent / pending / responded
    const disableSend =
      status === "sending" ||
      status === "sent" ||
      isPendingResponse ||
      hasResponse;

    // ---- UI STYLING ----
    const rowStyle = isPositiveResponse
      ? "bg-green-50 border-green-400 hover:border-green-500 hover:shadow-xl"
      : isNegativeResponse
      ? "bg-red-50 border-red-400 hover:border-red-500 hover:shadow-lg"
      : isPendingResponse
      ? "bg-yellow-50 border-yellow-400 hover:border-yellow-500 hover:shadow-lg"
      : "bg-gray-50 border-gray-200 hover:border-indigo-300 hover:shadow-md";

    // ---- VENDOR DATA ----
    const vendorName = safeValue(vendor.Potential_Buyer_1);
    const itemDescription = safeValue(vendor.Item_Description);
    const availableQty = safeValue(vendor.Quantity);
    const uqc = safeValue(vendor.UQC);
    const price = safeValue(vendor.Unit_Price);
    const vendorItemId = safeValue(vendor.id);

    return (
      <div
        className={`flex flex-col lg:flex-row lg:items-center justify-between p-3 rounded-xl border-2 transition-all gap-3 ${rowStyle}`}
      >
        {/* LEFT SECTION */}
        <div className="flex items-center gap-3 flex-1">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-5 h-5 rounded border-gray-300 text-indigo-600 focus:ring-2 focus:ring-indigo-500"
          />

          {isPositiveResponse && (
            <CheckCircle className="w-5 h-5 text-green-600 animate-pulse" />
          )}
          {isNegativeResponse && (
            <AlertCircle className="w-5 h-5 text-red-600 animate-pulse" />
          )}
          {isPendingResponse && (
            <Clock className="w-5 h-5 text-yellow-600 animate-pulse" />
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
              <span className="text-green-700 font-bold text-sm">
                ₹{price}
              </span>
            </div>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-2">
          <button
            onClick={() => onSendRFQ(vendor)}
            disabled={disableSend}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-md whitespace-nowrap ${
              disableSend
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-lg transform hover:scale-105"
            }`}
          >
            {status === "sending" ? (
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
            onClick={() => onViewResponse(vendor)}
            className={`px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transform hover:scale-105 transition-all flex items-center gap-2 whitespace-nowrap ${
              isPositiveResponse
                ? "bg-green-600 text-white ring-2 ring-green-400"
                : isNegativeResponse
                ? "bg-red-600 text-white ring-2 ring-red-400"
                : isPendingResponse
                ? "bg-yellow-600 text-white ring-2 ring-yellow-400"
                : "bg-purple-600 text-white hover:bg-purple-700"
            }`}
          >
            {isPositiveResponse ? (
              <>
                <CheckCircle className="w-4 h-4" />
                Available
              </>
            ) : isNegativeResponse ? (
              <>
                <AlertCircle className="w-4 h-4" />
                Not Available
              </>
            ) : isPendingResponse ? (
              <>
                <Clock className="w-4 h-4" />
                Pending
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
