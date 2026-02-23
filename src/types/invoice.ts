export interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface InvoiceData {
  company: {
    name: string;
    logo: string;
    address: string;
    phone: string;
    email: string;
  };
  customer: {
    name: string;
    address: string;
    phone: string;
    email: string;
  };
  products: Product[];
  discount: {
    type: 'percentage' | 'fixed';
    value: number;
  };
  currency: string;
  invoiceNumber: string;
  invoiceDate: string;
  payment: {
    method: string;
    bankName: string;
    accountHolder: string;
    accountNumber: string;
    ifscCode: string;
    upiId: string;
  };
}
