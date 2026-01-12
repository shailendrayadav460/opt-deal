import React, { useState, useEffect } from 'react';
import { Calendar, Upload, Mail, Send, CheckCircle, XCircle, AlertCircle, Plus, X, ChevronLeft, ChevronRight, FileText } from 'lucide-react';

<<<<<<< HEAD
// Main App Component
export default function BulkEmailCRM() {
  // Original CSV data - STATIC (never changes)
  const [originalCsvData, setOriginalCsvData] = useState([]);
  
  // Valid emails with dynamic status updates
  const [validEmails, setValidEmails] = useState([]);
  
  // Pagination states
  const [csvDisplayCount, setCsvDisplayCount] = useState(6);
  const [validEmailsDisplayCount, setValidEmailsDisplayCount] = useState(6);
  
  // Refs for scrolling
  const validEmailsRef = React.useRef(null);
  const csvDataRef = React.useRef(null);
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedCount, setSelectedCount] = useState(0);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showMailSelector, setShowMailSelector] = useState(false);
  const [showTemplateModal, setShowTemplateModal] = useState(false);
  const [showCreateTemplate, setShowCreateTemplate] = useState(false);
  const [showEmailDetail, setShowEmailDetail] = useState(false);
  const [selectedEmailDetail, setSelectedEmailDetail] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [alerts, setAlerts] = useState([]);
=======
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
>>>>>>> 9debdfab20f89eba5d63c7613da97783e500942c

  const [templates, setTemplates] = useState([
    {
      id: 1,
      name: "Welcome Email",
      subject: "Welcome to Our Platform!",
      message: "Hi there!\n\nWelcome to our platform. We're excited to have you on board!\n\nBest regards,\nThe Team"
    },
    {
      id: 2,
      name: "Newsletter",
      subject: "Monthly Newsletter - Latest Updates",
      message: "Hello!\n\nHere are the latest updates from our platform this month.\n\nStay tuned for more!\n\nBest,\nThe Team"
    },
    {
      id: 3,
      name: "Product Launch",
      subject: "Exciting New Product Launch!",
      message: "Dear Customer,\n\nWe're thrilled to announce our new product launch. Check it out today!\n\nCheers,\nThe Team"
    },
    {
      id: 4,
      name: "Follow Up",
      subject: "Following Up - Have You Seen This?",
      message: "Hi,\n\nJust following up on our previous message. We'd love to hear from you!\n\nBest,\nThe Team"
    },
    {
      id: 5,
      name: "Thank You",
      subject: "Thank You for Your Support!",
      message: "Dear Valued Customer,\n\nThank you for your continued support. We appreciate you!\n\nWarm regards,\nThe Team"
    }
  ]);

  // Email validation function
  const validateEmail = (email) => {
    const re = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  };

  // Parse CSV
  const handleCSVUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

<<<<<<< HEAD
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      const lines = text.split('\n');
      const headers = lines[0].split(',').map(h => h.trim());
      
      const parsedOriginalData = [];
      const parsedValidEmails = [];
=======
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
>>>>>>> 9debdfab20f89eba5d63c7613da97783e500942c
      
      for (let i = 1; i < lines.length; i++) {
        if (lines[i].trim()) {
          const values = lines[i].split(',').map(v => v.trim());
          const email = values[0] || values[headers.indexOf('email')] || values[headers.indexOf('Email')];
          
          if (email) {
            const isValid = validateEmail(email);
            
            // Original CSV data - STATIC (never changes)
            const originalEmailData = {
              sno: i,
              email: email,
              valid: isValid,
              status: isValid ? 'pending' : 'invalid'
            };
            parsedOriginalData.push(originalEmailData);
            
            // Valid emails - DYNAMIC (will update with status changes)
            if (isValid) {
              const validEmailData = {
                sno: i,
                email: email,
                valid: true,
                status: 'pending'
              };
              parsedValidEmails.push(validEmailData);
            }
          }
        }
      }
<<<<<<< HEAD
      
      // Set original static data
      setOriginalCsvData(parsedOriginalData);
      
      // Set valid emails (these will be updated dynamically)
      setValidEmails(parsedValidEmails);
      
      // Reset pagination to 6
      setCsvDisplayCount(6);
      setValidEmailsDisplayCount(6);
      
      addAlert('success', `CSV uploaded successfully! Found ${parsedValidEmails.length} valid emails out of ${parsedOriginalData.length} total.`);
=======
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
>>>>>>> 9debdfab20f89eba5d63c7613da97783e500942c
    };
    reader.readAsText(file);
  };

  // Add alert
  const addAlert = (type, message) => {
    const id = Date.now();
    setAlerts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setAlerts(prev => prev.filter(alert => alert.id !== id));
    }, 5000);
  };

<<<<<<< HEAD
  // Send emails - Only updates Valid Emails table (dynamic)
  const handleSendEmails = () => {
    if (!selectedDate) {
      addAlert('error', 'Please select a date first!');
      return;
    }
    
    if (selectedCount === 0) {
      addAlert('error', 'Please select number of emails to send!');
      return;
    }
    
    if (!selectedTemplate) {
      addAlert('error', 'Please select a template first!');
      return;
    }

    // Simulate sending emails - ONLY update Valid Emails table
    setTimeout(() => {
      const updatedValidEmails = validEmails.map((email, index) => {
        if (index < selectedCount) {
          return { ...email, status: Math.random() > 0.05 ? 'sent' : 'failed' };
        }
        return email;
      });
      
      // Update only valid emails (dynamic table)
      setValidEmails(updatedValidEmails);
      
      // CSV data remains unchanged (static table)
      
      setShowMailSelector(false);
      addAlert('success', `Successfully sent ${selectedCount} emails!`);
    }, 1000);
  };
=======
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
>>>>>>> 9debdfab20f89eba5d63c7613da97783e500942c

  // Handle email click to show details
  const handleEmailClick = (email) => {
    setSelectedEmailDetail(email);
    setShowEmailDetail(true);
  };

  // Load more for infinite scroll (6 at a time)
  const loadMoreCsvData = () => {
    setCsvDisplayCount(prev => Math.min(prev + 6, originalCsvData.length));
  };

  const loadMoreValidEmails = () => {
    setValidEmailsDisplayCount(prev => Math.min(prev + 6, validEmails.length));
  };

  // Scroll to Valid Emails Table
  const scrollToValidEmails = () => {
    validEmailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Scroll to CSV Data Table
  const scrollToCsvData = () => {
    csvDataRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Stats calculation
  const stats = {
    total: originalCsvData.length,
    valid: validEmails.length,
    sent: validEmails.filter(e => e.status === 'sent').length,
    failed: validEmails.filter(e => e.status === 'failed').length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-x-hidden">
      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }
        
        ::-webkit-scrollbar-track {
          background: linear-gradient(180deg, #e0e7ff 0%, #ddd6fe 100%);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #6366f1 0%, #8b5cf6 100%);
          border-radius: 10px;
          border: 2px solid #e0e7ff;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #4f46e5 0%, #7c3aed 100%);
        }
        
        /* Smooth Scroll */
        html {
          scroll-behavior: smooth;
        }
        
        /* Table Scrollbar */
        .table-container::-webkit-scrollbar {
          height: 8px;
        }
        
        .table-container::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        
        .table-container::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 10px;
        }
      `}</style>

      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      {/* Alert Container */}
      <AlertContainer alerts={alerts} />

      <div className="relative z-10 max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        {/* Navigation */}
        <Navigation 
          onUploadCSV={handleCSVUpload}
          onOpenMailSelector={() => setShowMailSelector(true)}
          onOpenTemplates={() => setShowTemplateModal(true)}
          hasValidEmails={validEmails.length > 0}
        />

        {/* Stats */}
        <StatsGrid stats={stats} onValidEmailsClick={scrollToValidEmails} onTotalEmailsClick={scrollToCsvData} />

        {/* CSV Data Table - STATIC */}
        {originalCsvData.length > 0 && (
          <div ref={csvDataRef}>
            <CSVDataTable 
              data={originalCsvData.slice(0, csvDisplayCount)}
              totalCount={originalCsvData.length}
              displayCount={csvDisplayCount}
              onLoadMore={loadMoreCsvData}
              onEmailClick={handleEmailClick}
            />
          </div>
        )}

        {/* Valid Emails Table - DYNAMIC */}
        {validEmails.length > 0 && (
          <div ref={validEmailsRef}>
            <ValidEmailsTable 
              data={validEmails.slice(0, validEmailsDisplayCount)}
              totalCount={validEmails.length}
              displayCount={validEmailsDisplayCount}
              onLoadMore={loadMoreValidEmails}
            />
          </div>
        )}
      </div>

      {/* Mail Selector Modal */}
      {showMailSelector && (
        <MailSelectorModal
          validEmails={validEmails}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          selectedCount={selectedCount}
          setSelectedCount={setSelectedCount}
          selectedTemplate={selectedTemplate}
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
          onClose={() => setShowMailSelector(false)}
          onSend={handleSendEmails}
          addAlert={addAlert}
        />
      )}

      {/* Template Modal */}
      {showTemplateModal && (
        <TemplateModal
          templates={templates}
          onClose={() => setShowTemplateModal(false)}
          onSelectTemplate={(template) => {
            setSelectedTemplate(template);
            setShowTemplateModal(false);
            addAlert('success', `Template "${template.name}" selected!`);
          }}
          onCreateNew={() => {
            setShowTemplateModal(false);
            setShowCreateTemplate(true);
          }}
        />
      )}

      {/* Create Template Modal */}
      {showCreateTemplate && (
        <CreateTemplateModal
          onClose={() => setShowCreateTemplate(false)}
          onSave={(template) => {
            setTemplates([...templates, { ...template, id: templates.length + 1 }]);
            setShowCreateTemplate(false);
            addAlert('success', 'Template created successfully!');
          }}
        />
      )}

      {/* Email Detail Modal */}
      {showEmailDetail && selectedEmailDetail && (
        <EmailDetailModal
          email={selectedEmailDetail}
          onClose={() => {
            setShowEmailDetail(false);
            setSelectedEmailDetail(null);
          }}
        />
      )}

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.5s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.5s ease-out forwards;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
        
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-slideInRight {
          animation: slideInRight 0.4s ease-out;
        }
        
        .smooth-scroll {
          scroll-behavior: smooth;
        }
        
        .smooth-scroll::-webkit-scrollbar {
          width: 8px;
        }
        
        .smooth-scroll::-webkit-scrollbar-track {
          background: #f1f5f9;
          border-radius: 10px;
        }
        
        .smooth-scroll::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, #3b82f6 0%, #8b5cf6 100%);
          border-radius: 10px;
        }
        
        .smooth-scroll::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(180deg, #2563eb 0%, #7c3aed 100%);
        }
      `}</style>
    </div>
  );
}

// Navigation Component
function Navigation({ onUploadCSV, onOpenMailSelector, onOpenTemplates, hasValidEmails }) {
  return (
    <nav className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6 mb-8 animate-slideDown">
      <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
            <Mail className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Bulk Email CRM
          </h1>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button
            onClick={onOpenMailSelector}
            disabled={!hasValidEmails}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Calendar className="w-5 h-5" />
            Mail Selector
          </button>
          
          <label className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer">
            <Upload className="w-5 h-5" />
            Upload CSV
            <input type="file" accept=".csv" onChange={onUploadCSV} className="hidden" />
          </label>
          
          <button
            onClick={onOpenTemplates}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-indigo-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            <FileText className="w-5 h-5" />
            Templates
          </button>
        </div>
      </div>
    </nav>
  );
}

// Stats Grid Component
function StatsGrid({ stats, onValidEmailsClick, onTotalEmailsClick }) {
  const statCards = [
    { 
      label: 'Total Emails', 
      value: stats.total, 
      color: 'from-blue-500 to-blue-600', 
      icon: Mail,
      onClick: onTotalEmailsClick,
      clickable: stats.total > 0
    },
    { 
      label: 'Valid Emails', 
      value: stats.valid, 
      color: 'from-green-500 to-green-600', 
      icon: CheckCircle,
      onClick: onValidEmailsClick,
      clickable: stats.valid > 0
    },
    { 
      label: 'Sent', 
      value: stats.sent, 
      color: 'from-purple-500 to-purple-600', 
      icon: Send,
      clickable: false
    },
    { 
      label: 'Failed', 
      value: stats.failed, 
      color: 'from-red-500 to-red-600', 
      icon: XCircle,
      clickable: false
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((stat, index) => (
        <StatCard key={index} {...stat} index={index} />
      ))}
    </div>
  );
}

// Stat Card Component
function StatCard({ label, value, color, icon: Icon, index, onClick, clickable }) {
  return (
    <div 
      onClick={clickable ? onClick : undefined}
      className={`bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6 transform transition-all duration-300 animate-fadeInUp ${
        clickable 
          ? 'hover:scale-105 cursor-pointer hover:shadow-2xl hover:border-blue-300' 
          : 'hover:scale-105'
      }`}
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {clickable && (
          <span className="text-xs text-blue-500 font-semibold bg-blue-50 px-3 py-1 rounded-full">
            👆 Click to view
          </span>
        )}
      </div>
      <div className={`text-4xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent mb-2`}>
        {value}
      </div>
      <div className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
        {label}
      </div>
    </div>
  );
}

// CSV Data Table Component - STATIC (Original Data)
function CSVDataTable({ data, totalCount, displayCount, onLoadMore, onEmailClick }) {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6 mb-8 animate-fadeInUp">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
        <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full"></div>
        Original CSV Data (Static)
      </h2>
      
      <p className="text-sm text-gray-600 mb-6 bg-blue-50 border border-blue-200 rounded-lg p-3">
        📋 This table shows original CSV data. Click on any valid email to view details. Initially shows 6 emails, scroll down to load more.
      </p>
      
      <div className="overflow-x-auto rounded-xl border border-gray-200 table-container">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-50 to-purple-50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">S.No</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Validation</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Original Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row) => (
              <tr 
                key={row.sno} 
                onClick={() => row.valid && onEmailClick(row)}
                className={`transition-colors duration-150 ${
                  row.valid 
                    ? 'hover:bg-blue-50/50 cursor-pointer hover:shadow-md' 
                    : 'hover:bg-red-50/30'
                }`}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.sno}</td>
                <td className={`px-6 py-4 whitespace-nowrap text-sm font-semibold ${row.valid ? 'text-green-600' : 'text-red-600'}`}>
                  {row.email}
                  {row.valid && (
                    <span className="ml-2 text-xs text-blue-500">👆 Click to view</span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {row.valid ? (
                    <span className="flex items-center gap-2 text-green-600 font-semibold">
                      <CheckCircle className="w-4 h-4" />
                      Valid
                    </span>
                  ) : (
                    <span className="flex items-center gap-2 text-red-600 font-semibold">
                      <XCircle className="w-4 h-4" />
                      Invalid
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Load More Button */}
      {displayCount < totalCount && (
        <div className="mt-6 text-center">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Load More ({displayCount} of {totalCount})
          </button>
        </div>
      )}
    </div>
  );
}

// Valid Emails Table Component - DYNAMIC (Status Updates Here)
function ValidEmailsTable({ data, totalCount, displayCount, onLoadMore }) {
  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 p-6 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
        <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-green-600 rounded-full"></div>
        Valid Working Emails (Dynamic)
      </h2>
      
      <p className="text-sm text-gray-600 mb-6 bg-green-50 border border-green-200 rounded-lg p-3">
        ✅ This table shows valid emails with real-time status updates. Initially shows 6 emails, scroll down to load more.
      </p>
      
      <div className="overflow-x-auto rounded-xl border border-gray-200 table-container">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-green-50 to-emerald-50 sticky top-0 z-10">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">S.No</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Email</th>
              <th className="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider">Current Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={index} className="hover:bg-green-50/50 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{index + 1}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">{row.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* Load More Button */}
      {displayCount < totalCount && (
        <div className="mt-6 text-center">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Load More ({displayCount} of {totalCount})
          </button>
        </div>
      )}
    </div>
  );
}

// Status Badge Component
function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white',
    sent: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white',
    failed: 'bg-gradient-to-r from-red-500 to-red-600 text-white',
    invalid: 'bg-gradient-to-r from-gray-400 to-gray-500 text-white'
  };

  return (
    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md ${styles[status]}`}>
      {status}
    </span>
  );
}

// Mail Selector Modal Component
function MailSelectorModal({ validEmails, selectedDate, setSelectedDate, selectedCount, setSelectedCount, selectedTemplate, currentMonth, setCurrentMonth, onClose, onSend, addAlert }) {
  const countOptions = [20, 30, 40, 50, 100];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 animate-scaleIn">
        <div className="p-8 max-h-[85vh] overflow-y-auto smooth-scroll">
          <div className="flex justify-between items-center mb-6 sticky top-0 bg-white pb-4 z-10">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Schedule Email Campaign
            </h2>
            <button onClick={onClose} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

<<<<<<< HEAD
          {/* Calendar */}
          <CalendarPicker 
            currentMonth={currentMonth}
            setCurrentMonth={setCurrentMonth}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
=======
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
>>>>>>> 9debdfab20f89eba5d63c7613da97783e500942c
          />

          {/* Selected Date Display */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Selected Date:</label>
            <input 
              type="text" 
              value={selectedDate ? selectedDate.toDateString() : ''} 
              readOnly 
              placeholder="Select a date"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 font-semibold"
            />
          </div>

          {/* Count Selector */}
          <div className="mb-6">
            <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Number of Emails to Send:</label>
            <div className="flex flex-wrap gap-3">
              {countOptions.map(count => (
                <button
                  key={count}
                  onClick={() => {
                    if (count > validEmails.length) {
                      addAlert('error', `You only have ${validEmails.length} valid emails. Cannot select ${count}.`);
                    } else {
                      setSelectedCount(count);
                      addAlert('success', `Selected ${count} emails to send.`);
                    }
                  }}
                  disabled={count > validEmails.length}
                  className={`px-6 py-3 rounded-xl font-bold transition-all duration-200 ${
                    selectedCount === count
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg scale-105'
                      : count > validEmails.length
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {/* Template Status */}
          {selectedTemplate && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl">
              <p className="text-sm font-semibold text-green-800">
                ✓ Template Selected: <span className="font-bold">{selectedTemplate.name}</span>
              </p>
            </div>
          )}

          <button
            onClick={onSend}
            className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-3"
          >
            <Send className="w-6 h-6" />
            Send Emails
          </button>
        </div>
      </div>
    </div>
  );
}

// Calendar Picker Component
function CalendarPicker({ currentMonth, setCurrentMonth, selectedDate, setSelectedDate }) {
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    return { firstDay, daysInMonth };
  };

  const { firstDay, daysInMonth } = getDaysInMonth(currentMonth);
  const today = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl border border-blue-100">
      <div className="flex justify-between items-center mb-4">
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1))}
          className="w-10 h-10 rounded-xl bg-white shadow-md hover:shadow-lg flex items-center justify-center transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-gray-700" />
        </button>
        
        <h3 className="text-xl font-bold text-gray-800">
          {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
        </h3>
        
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1))}
          className="w-10 h-10 rounded-xl bg-white shadow-md hover:shadow-lg flex items-center justify-center transition-all"
        >
          <ChevronRight className="w-5 h-5 text-gray-700" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {days.map(day => (
          <div key={day} className="text-center text-sm font-bold text-gray-600 py-2">
            {day}
          </div>
        ))}
        
        {[...Array(firstDay)].map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        
        {[...Array(daysInMonth)].map((_, i) => {
          const day = i + 1;
          const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
          const isToday = date.toDateString() === today.toDateString();
          const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
          
          return (
            <button
              key={day}
              onClick={() => setSelectedDate(date)}
              className={`aspect-square rounded-xl font-semibold transition-all duration-200 ${
                isSelected
                  ? 'bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg scale-110'
                  : isToday
                  ? 'bg-white border-2 border-blue-500 text-blue-600 hover:bg-blue-50'
                  : 'bg-white hover:bg-blue-50 text-gray-700'
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Template Modal Component
function TemplateModal({ templates, onClose, onSelectTemplate, onCreateNew }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 animate-scaleIn">
        <div className="p-8 max-h-[85vh] overflow-y-auto smooth-scroll">
          <div className="flex justify-between items-center mb-6 sticky top-0 bg-white pb-4 z-10">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Email Templates
            </h2>
            <button onClick={onClose} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <button
            onClick={onCreateNew}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold mb-6 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create New Template
          </button>

          <div className="space-y-4">
            {templates.map(template => (
              <div
                key={template.id}
                onClick={() => onSelectTemplate(template)}
                className="p-6 bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl border border-gray-200 hover:border-blue-300 cursor-pointer transition-all duration-200 hover:shadow-lg transform hover:-translate-y-1"
              >
                <h3 className="text-xl font-bold text-gray-800 mb-2">{template.name}</h3>
                <p className="text-sm font-semibold text-gray-600 mb-2">
                  <span className="text-blue-600">Subject:</span> {template.subject}
                </p>
                <p className="text-sm text-gray-600 line-clamp-2">{template.message}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Create Template Modal Component
function CreateTemplateModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full my-8 animate-scaleIn">
        <div className="p-8 max-h-[85vh] overflow-y-auto smooth-scroll">
          <div className="flex justify-between items-center mb-6 sticky top-0 bg-white pb-4 z-10">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Create Email Template
            </h2>
            <button onClick={onClose} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Template Name:</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Welcome Email"
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Subject:</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Email subject"
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Message:</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Email message content"
                required
                rows={6}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-6 h-6" />
              Save Template
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Email Detail Modal Component
function EmailDetailModal({ email, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full animate-scaleIn">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Email Details
            </h2>
            <button onClick={onClose} className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Email Address */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <label className="block text-sm font-bold text-gray-600 uppercase tracking-wider mb-2">Email Address</label>
              <p className="text-2xl font-bold text-green-600 break-all">{email.email}</p>
            </div>

            {/* Serial Number */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">S.No</label>
                <p className="text-3xl font-bold text-gray-800">{email.sno}</p>
              </div>

              {/* Validation Status */}
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
                <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-2">Validation</label>
                <div className="flex items-center gap-2">
                  {email.valid ? (
                    <>
                      <CheckCircle className="w-8 h-8 text-green-600" />
                      <span className="text-lg font-bold text-green-600">Valid</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-8 h-8 text-red-600" />
                      <span className="text-lg font-bold text-red-600">Invalid</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Original Status */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <label className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-3">Original Status</label>
              <StatusBadge status={email.status} />
            </div>

            {/* Info Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-700">
                  This is the <span className="font-bold">original data from CSV</span>. Status updates are shown in the <span className="font-bold text-green-600">"Valid Working Emails"</span> table.
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full mt-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// Alert Container Component
function AlertContainer({ alerts }) {
  return (
    <div className="fixed top-4 right-4 z-50 space-y-3 max-w-md">
      {alerts.map(alert => (
        <Alert key={alert.id} type={alert.type} message={alert.message} />
      ))}
    </div>
  );
}

// Alert Component
function Alert({ type, message }) {
  const styles = {
    success: 'bg-gradient-to-r from-green-500 to-emerald-600',
    error: 'bg-gradient-to-r from-red-500 to-red-600',
    warning: 'bg-gradient-to-r from-yellow-500 to-orange-600'
  };

  const icons = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle
  };

  const Icon = icons[type];

  return (
    <div className={`${styles[type]} text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-slideInRight`}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p className="font-semibold">{message}</p>
    </div>
  );
}