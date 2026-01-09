import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Search,
  Package,
  Users,
  Filter,
  Upload,
  RefreshCw,
  Phone,
  Mail,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import API_CONFIG, { getFieldValue } from "../../utils/config.jsx";
import { VendorCRMDetailsModal } from "../shared/VendorCRMDetailsModal.jsx";
import CsvUploadModal from "../csvUpload/CsvUploadModal.jsx";
import axios from "axios";

import VENDOR_API_BASE_URL from "../../utils/config.jsx";
import { base_url } from "../../utils/api.js";

const AllProductsView = ({ isVisible }) => {
  if (!isVisible) {
    return null;
  }

  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(50);
  const [totalPages, setTotalPages] = useState(1);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [statusFilter, setStatusFilter] = useState("All");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [totalProductsCount, setTotalProductsCountState] = useState(0);
  const [allProductdata, setAllProductdata] = useState([]);
  const [expandedCell, setExpandedCell] = useState(null);

  console.log("All Product Data:", allProductdata);

  // --- Refs ---
  const tableContainerRef = useRef(null);
  const filteredVendorsRef = useRef([]);

  const getAllProductsCount = async () => {
    try {
      const response = await axios.get(
        `${base_url}/api/products/count/total`
      );
      setTotalProductsCountState(response.data.totalProducts);
      // Calculate total pages based on total products
      setTotalPages(Math.ceil(response.data.totalProducts / itemsPerPage));
    } catch (error) {
      console.error("Error fetching total products count:", error);
    }
  };

  useEffect(() => {
    getAllProductsCount();
  }, [itemsPerPage]);

  const getAllProducts = async (page = 1) => {
    setLoading(true);
    setError("");
    try {
      // Calculate the offset based on page number
      const offset = (page - 1) * itemsPerPage;
      
      // Pass page number and limit to your API
      // Adjust the API endpoint based on your backend implementation
      const response = await axios.get(
        // `http://localhost:5000/api/products?page=${page}&limit=${itemsPerPage}&offset=${offset}`
        `${base_url}/api/products?limit=${itemsPerPage}&cursor=${offset}`
      );
      
      setAllProductdata(response.data.data);
      
      // If your API returns pagination info, use it
      if (response.data.pagination) {
        setTotalPages(response.data.pagination.totalPages);
        setTotalProductsCountState(response.data.pagination.totalItems);
      }
    } catch (error) {
      console.error("Error fetching all products:", error);
      setError("Failed to fetch products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllProducts(currentPage);
  }, [currentPage, itemsPerPage]);

  // --- Handlers ---

  const toggleCellExpand = useCallback((key) => {
    setExpandedCell((prev) => (prev === key ? null : key));
  }, []);

  const openDetailsModal = (vendor) => {
    setSelectedVendor(vendor);
    setShowDetailsModal(true);
  };
  
  const closeDetailsModal = () => {
    setShowDetailsModal(false);
    setSelectedVendor(null);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      // Scroll to top of table when page changes
      if (tableContainerRef.current) {
        tableContainerRef.current.scrollTop = 0;
      }
    }
  };

  const handleRefresh = () => {
    setCurrentPage(1);
    getAllProducts(1);
    getAllProductsCount();
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        pages.push(currentPage - 1);
        pages.push(currentPage);
        pages.push(currentPage + 1);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header / Search / Upload Area */}
      <div className="bg-white border-b border-gray-200 shadow-sm p-3 sm:p-4 md:p-6 flex-shrink-0">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search product..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-indigo-500 text-xs sm:text-sm font-bold"
            />
          </div>

          <div className="flex gap-2 flex-shrink-0">
            {/* <button
              onClick={handleRefresh}
              disabled={loading}
              className={`px-3 py-2 rounded-lg flex items-center justify-center gap-2 text-xs sm:text-sm shadow-md transition-all font-bold ${
                loading
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-green-600 text-white hover:bg-green-700"
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
              <span>Refresh DB</span>
            </button> */}

            {showUploadModal && (
              <CsvUploadModal
                onClose={() => setShowUploadModal(false)}
                onSuccess={() => {
                  handleRefresh();
                }}
              />
            )}
            <button
              type="button"
              onClick={() => setShowUploadModal(true)}
              className="bg-indigo-600 text-white px-3 py-2 rounded-lg hover:bg-indigo-700 cursor-pointer flex items-center gap-2 text-xs sm:text-sm shadow-md transition-all font-bold"
            >
              <Upload className="w-4 h-4" />
              <span>Upload CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 p-3 sm:p-4 md:p-6 pb-0 flex-shrink-0">
        <div className="bg-white rounded-xl p-3 sm:p-4 border-l-4 border-indigo-500 shadow-md flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-[10px] sm:text-xs mb-1 font-bold">
              Total Products
            </p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">
              {totalProductsCount}
            </p>
          </div>
          <div className="bg-indigo-100 p-2 rounded-full">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-indigo-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-3 sm:p-4 border-l-4 border-green-500 shadow-md flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-[10px] sm:text-xs mb-1 font-bold">
              Current Page
            </p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">
              {currentPage} / {totalPages}
            </p>
          </div>
          <div className="bg-green-100 p-2 rounded-full">
            <Filter className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
          </div>
        </div>
        <div className="bg-white rounded-xl p-3 sm:p-4 border-l-4 border-purple-500 shadow-md sm:col-span-2 lg:col-span-1 flex items-center justify-between">
          <div>
            <p className="text-gray-600 text-[10px] sm:text-xs mb-1 font-bold">
              Displayed Items
            </p>
            <p className="text-xl sm:text-2xl font-bold text-gray-900">
              {allProductdata.length}
            </p>
          </div>
          <div className="bg-purple-100 p-2 rounded-full">
            <Package className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
          </div>
        </div>
      </div> */}

      {/* Main Content Area */}
      <div className="flex-1 p-3 sm:p-4 md:p-6 pt-3 overflow-hidden">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 px-3 py-2 rounded-lg mb-3 text-xs sm:text-sm shadow-md">
            <p className="font-semibold">Error:</p>
            <p>{error}</p>
          </div>
        )}

        {loading && allProductdata.length === 0 && (
          <div className="text-center py-6 bg-white rounded-xl shadow-md">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-gray-200 border-t-indigo-600"></div>
            <p className="mt-2 text-gray-600 text-xs sm:text-sm font-medium">
              Loading Database vendor data...
            </p>
          </div>
        )}
        
        {!loading &&
          allProductdata.length === 0 &&
          !error &&
          searchTerm.trim() === "" &&
          statusFilter === "All" && (
            <div className="text-center py-16 bg-white rounded-xl shadow-md">
              <Package className="w-20 h-20 text-indigo-200 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-400 mb-2">
                No Database Data
              </h3>
              <p className="text-gray-500">
                Upload a CSV file or check API connection.
              </p>
            </div>
          )}

        {allProductdata.length > 0 && (
          <div className="bg-white rounded-md shadow-lg flex flex-col h-full overflow-hidden">
            {/* Table Container */}
            <div
              ref={tableContainerRef}
              className="overflow-y-auto flex-1 relative"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              <style>{`
                div[ref]::-webkit-scrollbar {
                  display: none !important;
                  width: 0 !important;
                  height: 0 !important;
                }
              `}</style>
              <div className="overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                <style>{`
                  .overflow-x-auto::-webkit-scrollbar {
                    display: none !important;
                  }
                `}</style>
                <table className="w-full table-fixed">
                  <thead className="bg-indigo-600 sticky top-0 z-10">
                    <tr>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '28%' }}>
                        Item Description
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '10%' }}>
                        Buyer 1
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '5%' }}>
                        Qty
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '5%' }}>
                        UQC
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '7%' }}>
                        Unit Price
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '11%' }}>
                        Buyer 2
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '11%' }}>
                        Contact
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '12%' }}>
                        Email
                      </th>
                      <th className="px-2 py-2 text-left text-[10px] font-bold text-white uppercase tracking-wider" style={{ width: '11%' }}>
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {allProductdata.map((vendor, index) => {
                      const descriptionKey = `${index}-desc`;
                      const buyer1Key = `${index}-buyer1`;
                      const buyer2Key = `${index}-buyer2`;
                      const contactKey = `${index}-contact`;
                      const emailKey = `${index}-email`;

                      const isDescExpanded = expandedCell === descriptionKey;
                      const isBuyer1Expanded = expandedCell === buyer1Key;
                      const isBuyer2Expanded = expandedCell === buyer2Key;
                      const isContactExpanded = expandedCell === contactKey;
                      const isEmailExpanded = expandedCell === emailKey;

                      const description = getFieldValue(
                        vendor,
                        "Item_Description",
                        "itemDescription",
                        "item_description"
                      );
                      const contactDetail = getFieldValue(
                        vendor,
                        "Potential_Buyer_1_Contact_Details",
                        "Potential_Buyer_1_Contact_Detail",
                        "potentialBuyer1ContactDetails",
                        "potentialBuyer1ContactDetail",
                        "contactDetails",
                        "contact_details",
                        "contact"
                      );
                      const emailDetail = getFieldValue(
                        vendor,
                        "Potential_Buyer_1_Email",
                        "potentialBuyer1Email",
                        "emailId",
                        "email_id",
                        "email"
                      );
                      const buyer1 = getFieldValue(
                        vendor,
                        "Potential_Buyer_1",
                        "potentialBuyer1",
                        "potential_buyer_1"
                      );
                      const buyer2 = getFieldValue(
                        vendor,
                        "Potential_Buyer_2",
                        "potentialBuyer2",
                        "potential_buyer_2"
                      );

                      return (
                        <tr
                          key={index}
                          className="hover:bg-indigo-50 transition-colors"
                        >
                          <td
                            className="px-2 py-2 text-[10px] text-gray-900 cursor-pointer overflow-hidden"
                            onClick={() => toggleCellExpand(descriptionKey)}
                          >
                            <span
                              className={
                                isDescExpanded
                                  ? "whitespace-normal break-words"
                                  : "truncate block"
                              }
                            >
                              {description}
                            </span>
                          </td>
                          <td
                            className={`px-2 py-2 text-[10px] text-gray-700 cursor-pointer overflow-hidden ${
                              isBuyer1Expanded
                                ? "whitespace-normal"
                                : "truncate"
                            }`}
                            onClick={() => toggleCellExpand(buyer1Key)}
                          >
                            {buyer1}
                          </td>
                          <td className="px-2 py-2 text-[10px] text-gray-700">
                            {getFieldValue(vendor, "Quantity")}
                          </td>
                          <td className="px-2 py-2 text-[10px] text-gray-700">
                            {getFieldValue(vendor, "UQC")}
                          </td>
                          <td className="px-2 py-2 text-[10px] text-indigo-600 font-bold">
                            {getFieldValue(vendor, "Unit_Price")}
                          </td>
                          <td
                            className={`px-2 py-2 text-[10px] text-gray-700 cursor-pointer overflow-hidden ${
                              isBuyer2Expanded
                                ? "whitespace-normal"
                                : "truncate"
                            }`}
                            onClick={() => toggleCellExpand(buyer2Key)}
                          >
                            {buyer2}
                          </td>
                          <td
                            className="px-1 py-2 text-[9px] cursor-pointer"
                            onClick={() => toggleCellExpand(contactKey)}
                          >
                            <div
                              className={`flex items-center gap-1 text-green-600 ${
                                isContactExpanded
                                  ? ""
                                  : "truncate"
                              }`}
                            >
                              <Phone className="w-3 h-3 flex-shrink-0" />
                              <span className="text-[10px]">{contactDetail}</span>
                            </div>
                          </td>
                          <td
                            className="px-1 py-2 text-[9px] cursor-pointer"
                            onClick={() => toggleCellExpand(emailKey)}
                          >
                            <div
                              className={`flex items-center gap-1 text-gray-600 ${
                                isEmailExpanded ? "" : "truncate"
                              }`}
                            >
                              <Mail className="w-3 h-3 flex-shrink-0" />
                              <span className="text-[10px]">{emailDetail}</span>
                            </div>
                          </td>
                          <td className="px-2 py-2 text-[10px]">
                            <button
                              onClick={() => openDetailsModal(vendor)}
                              className="bg-indigo-600 text-white px-2 py-1.5 rounded-lg text-[10px] hover:bg-indigo-700 transition-colors font-bold whitespace-nowrap"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination Controls */}
            <div className="border-t border-gray-200 bg-gray-50 px-4 py-3 flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1 || loading}
                  className={`relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                    currentPage === 1 || loading
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Previous
                </button>
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages || loading}
                  className={`ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md ${
                    currentPage === totalPages || loading
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  Next
                </button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700">
                    Showing{" "}
                    <span className="font-medium">
                      {(currentPage - 1) * itemsPerPage + 1}
                    </span>{" "}
                    to{" "}
                    <span className="font-medium">
                      {Math.min(currentPage * itemsPerPage, totalProductsCount)}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium">{totalProductsCount}</span>{" "}
                    results
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <button
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1 || loading}
                      className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 text-sm font-medium ${
                        currentPage === 1 || loading
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    
                    {getPageNumbers().map((page, idx) => (
                      page === '...' ? (
                        <span
                          key={`ellipsis-${idx}`}
                          className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700"
                        >
                          ...
                        </span>
                      ) : (
                        <button
                          key={page}
                          onClick={() => handlePageChange(page)}
                          disabled={loading}
                          className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                            currentPage === page
                              ? "z-10 bg-indigo-50 border-indigo-500 text-indigo-600"
                              : "bg-white border-gray-300 text-gray-500 hover:bg-gray-50"
                          } ${loading ? "cursor-not-allowed" : ""}`}
                        >
                          {page}
                        </button>
                      )
                    ))}
                    
                    <button
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages || loading}
                      className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 text-sm font-medium ${
                        currentPage === totalPages || loading
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-white text-gray-500 hover:bg-gray-50"
                      }`}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {showDetailsModal && (
        <VendorCRMDetailsModal
          selectedVendor={selectedVendor}
          onClose={closeDetailsModal}
        />
      )}
    </div>
  );
};

export default AllProductsView;