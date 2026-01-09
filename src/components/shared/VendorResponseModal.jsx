import React from 'react';
import { X, Package, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { safeValue } from '../../utils/config.jsx';

export const VendorResponseModal = React.memo(({ isOpen, onClose, vendorData, matchData }) => {
  if (!isOpen) return null;

  const hasResponse = vendorData && (
    vendorData.status === "YES" ||
    vendorData.status === "1" ||
    vendorData.status === "0" ||
    vendorData.status === "NO" ||
    vendorData.bestPrice !== null ||
    vendorData.responseReceivedAt !== null
  );

  const isAvailable = vendorData && (
    vendorData.status === "YES" || vendorData.status === "1"
  );

  const info = {
    rfqId: safeValue(vendorData?.rfqId),
    matchId: safeValue(vendorData?.matchId),
    vendorItemId: safeValue(vendorData?.vendorItemId),
    vendorName: safeValue(vendorData?.vendorName),
    productReq: safeValue(vendorData?.ProductReq),
    statusText: safeValue(vendorData?.statusText) || (hasResponse ? (isAvailable ? "Available" : "Not Available") : "Pending"),
    availability: safeValue(vendorData?.currentAvailability),
    location: safeValue(vendorData?.location),
    quantity: safeValue(vendorData?.quantity),
    bestPrice: safeValue(vendorData?.bestPrice),
    rfqSentAt: vendorData?.rfqSentAt ? new Date(vendorData.rfqSentAt).toLocaleString() : "—",
    responseReceivedAt: vendorData?.responseReceivedAt ? new Date(vendorData.responseReceivedAt).toLocaleString() : "—",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative max-w-2xl w-full bg-white rounded-2xl shadow-2xl border border-indigo-100 overflow-hidden flex flex-col max-h-[95vh]">
        <div className="p-5 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg">
              <Package className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">Vendor Response Details</h3>
              <p className="text-[10px] uppercase tracking-widest opacity-70 truncate max-w-[300px]">
                {info.vendorName}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="hover:bg-white/20 p-2 rounded-full transition-all">
            <X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <section>
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Basic Request Info</h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">RFQ ID</p>
                <p className="text-sm font-bold text-gray-800">{info.rfqId}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Match ID</p>
                <p className="text-sm font-bold text-gray-800">{info.matchId}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Vendor Item ID</p>
                <p className="text-sm font-bold text-gray-800">{info.vendorItemId}</p>
              </div>
              <div className="col-span-2 sm:col-span-3">
                <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Product Req</p>
                <p className="text-sm font-bold text-gray-800">{info.productReq}</p>
              </div>
            </div>
          </section>

          <section>
            <h4 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">Vendor Response</h4>
            
            {hasResponse ? (
              <div className={`p-6 rounded-2xl border-2 ${
                isAvailable ? 'bg-green-50 border-green-300' : 'bg-red-50 border-red-300'
              }`}>
                <div className="flex items-center gap-2 mb-4">
                  {isAvailable ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600" />
                  )}
                  <h5 className={`font-bold text-sm ${isAvailable ? 'text-green-700' : 'text-red-700'}`}>
                    Product {isAvailable ? 'Available' : 'Not Available'}
                  </h5>
                </div>

                <div className="grid grid-cols-2 gap-y-6 gap-x-12 px-2">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Status</p>
                    <p className={`text-sm font-bold ${isAvailable ? 'text-green-600' : 'text-red-500'}`}>
                      {info.statusText}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Location</p>
                    <p className="text-sm font-bold text-gray-800">{info.location}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Availability</p>
                    <p className="text-sm font-bold text-gray-800">{info.availability}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Available Qty</p>
                    <p className="text-sm font-bold text-gray-800">{info.quantity}</p>
                  </div>
                  {isAvailable && (
                    <div>
                      <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Best Price</p>
                      <p className="text-sm font-bold text-indigo-700">₹{info.bestPrice}</p>
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Sent At</p>
                    <p className="text-sm font-bold text-gray-800">{info.rfqSentAt}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider font-bold text-indigo-400 mb-1">Received At</p>
                    <p className="text-sm font-bold text-gray-800">{info.responseReceivedAt}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-indigo-50/50 border-2 border-dashed border-indigo-100 rounded-2xl p-10 text-center">
                <Clock className="w-12 h-12 text-indigo-300 mx-auto mb-4 animate-pulse" />
                <h5 className="font-bold text-indigo-900">Awaiting Response</h5>
                <p className="text-xs text-indigo-500 mt-2">
                  Waiting for {info.vendorName} to reply via WhatsApp.
                </p>
              </div>
            )}
          </section>
        </div>

        <div className="p-4 bg-gray-50 border-t flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 font-bold text-gray-500 hover:text-gray-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
});