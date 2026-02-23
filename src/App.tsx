import { useState, useEffect } from 'react';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import { InvoiceData, Product } from './types/invoice';

function App() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData>({
  company: {
    name: '',
    logo: '',
    address: '',
    phone: '',
    email: '',
  },
  customer: {
    name: '',
    address: '',
    phone: '',
    email: '',
  },
  products: [
    {
      id: '',
      name: '',
      quantity: 0,
      price: 0,
    },
  ],
  discount: {
    type: 'percentage', // or '' if your type allows it
    value: 0,
  },
  currency: '',
  invoiceNumber: '',
  invoiceDate: '',
  payment: {
    method: '',
    bankName: '',
    accountHolder: '',
    accountNumber: '',
    ifscCode: '',
    upiId: '',
  },
});

  const updateCompany = (field: keyof InvoiceData['company'], value: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      company: { ...prev.company, [field]: value },
    }));
  };

  const updateCustomer = (field: keyof InvoiceData['customer'], value: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      customer: { ...prev.customer, [field]: value },
    }));
  };

  const updateProduct = (id: string, field: keyof Product, value: string | number) => {
    setInvoiceData((prev) => ({
      ...prev,
      products: prev.products.map((p) =>
        p.id === id ? { ...p, [field]: value } : p
      ),
    }));
  };

  const addProduct = () => {
    const newProduct: Product = {
      id: Date.now().toString(),
      name: '',
      quantity: 1,
      price: 0,
    };
    setInvoiceData((prev) => ({
      ...prev,
      products: [...prev.products, newProduct],
    }));
  };

  const removeProduct = (id: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  const updateDiscount = (field: 'type' | 'value', value: string | number) => {
    setInvoiceData((prev) => ({
      ...prev,
      discount: { ...prev.discount, [field]: value },
    }));
  };

  const updatePayment = (field: keyof InvoiceData['payment'], value: string) => {
    setInvoiceData((prev) => ({
      ...prev,
      payment: { ...prev.payment, [field]: value },
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="print:hidden bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Invoice Generator</h1>
            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Print Invoice
              </button>
              <button
                onClick={handleDownloadPDF}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="print:hidden">
            <InvoiceForm
              invoiceData={invoiceData}
              updateCompany={updateCompany}
              updateCustomer={updateCustomer}
              updateProduct={updateProduct}
              addProduct={addProduct}
              removeProduct={removeProduct}
              updateDiscount={updateDiscount}
              updatePayment={updatePayment}
              setCurrency={(currency) =>
                setInvoiceData((prev) => ({ ...prev, currency }))
              }
              setInvoiceNumber={(invoiceNumber) =>
                setInvoiceData((prev) => ({ ...prev, invoiceNumber }))
              }
              setInvoiceDate={(invoiceDate) =>
                setInvoiceData((prev) => ({ ...prev, invoiceDate }))
              }
            />
          </div>

          <div>
            <InvoicePreview invoiceData={invoiceData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
