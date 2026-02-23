import { InvoiceData } from '../types/invoice';

interface InvoicePreviewProps {
  invoiceData: InvoiceData;
}

function InvoicePreview({ invoiceData }: InvoicePreviewProps) {
  const subtotal = invoiceData.products.reduce(
    (sum, product) => sum + product.quantity * product.price,
    0
  );

  const discountAmount =
    invoiceData.discount.type === 'percentage'
      ? (subtotal * invoiceData.discount.value) / 100
      : invoiceData.discount.value;

  const total = subtotal - discountAmount;

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 print:shadow-none print:rounded-none">
      <div className="border-b-2 border-gray-900 pb-6 mb-6">
        <div className="flex justify-between items-start">
          <div>
            {invoiceData.company.logo && (
              <img
                src={invoiceData.company.logo}
                alt="Company Logo"
                className="h-16 mb-4 object-contain"
              />
            )}
            <h1 className="text-3xl font-bold text-gray-900">
              {invoiceData.company.name}
            </h1>
            <p className="text-sm text-gray-600 mt-2 whitespace-pre-line">
              {invoiceData.company.address}
            </p>
            <p className="text-sm text-gray-600">{invoiceData.company.phone}</p>
            <p className="text-sm text-gray-600">{invoiceData.company.email}</p>
          </div>
          <div className="text-right">
            <h2 className="text-2xl font-bold text-gray-900">INVOICE</h2>
            <p className="text-sm text-gray-600 mt-2">
              <span className="font-semibold">Invoice #:</span>{' '}
              {invoiceData.invoiceNumber}
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold">Date:</span>{' '}
              {new Date(invoiceData.invoiceDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-semibold text-gray-700 mb-2">BILL TO:</h3>
        <div className="bg-gray-50 p-4 rounded">
          <p className="font-semibold text-gray-900">{invoiceData.customer.name}</p>
          <p className="text-sm text-gray-600 whitespace-pre-line">
            {invoiceData.customer.address}
          </p>
          <p className="text-sm text-gray-600">{invoiceData.customer.phone}</p>
          <p className="text-sm text-gray-600">{invoiceData.customer.email}</p>
        </div>
      </div>

      <div className="mb-8">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-900">
              <th className="text-left py-3 text-sm font-semibold text-gray-900">
                ITEM
              </th>
              <th className="text-center py-3 text-sm font-semibold text-gray-900">
                QTY
              </th>
              <th className="text-right py-3 text-sm font-semibold text-gray-900">
                PRICE
              </th>
              <th className="text-right py-3 text-sm font-semibold text-gray-900">
                AMOUNT
              </th>
            </tr>
          </thead>
          <tbody>
            {invoiceData.products.map((product) => (
              <tr key={product.id} className="border-b border-gray-200">
                <td className="py-3 text-sm text-gray-900">{product.name}</td>
                <td className="py-3 text-sm text-gray-900 text-center">
                  {product.quantity}
                </td>
                <td className="py-3 text-sm text-gray-900 text-right">
                  {invoiceData.currency}
                  {product.price.toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <td className="py-3 text-sm text-gray-900 text-right font-medium">
                  {invoiceData.currency}
                  {(product.quantity * product.price).toLocaleString('en-IN', {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end mb-8">
        <div className="w-64">
          <div className="flex justify-between py-2 text-sm">
            <span className="text-gray-600">Subtotal:</span>
            <span className="font-medium text-gray-900">
              {invoiceData.currency}
              {subtotal.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
          {invoiceData.discount.value > 0 && (
            <div className="flex justify-between py-2 text-sm">
              <span className="text-gray-600">
                Discount (
                {invoiceData.discount.type === 'percentage'
                  ? `${invoiceData.discount.value}%`
                  : `${invoiceData.currency}${invoiceData.discount.value}`}
                ):
              </span>
              <span className="font-medium text-red-600">
                -{invoiceData.currency}
                {discountAmount.toLocaleString('en-IN', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          )}
          <div className="flex justify-between py-3 text-lg border-t-2 border-gray-900">
            <span className="font-bold text-gray-900">Total:</span>
            <span className="font-bold text-gray-900">
              {invoiceData.currency}
              {total.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">PAYMENT DETAILS:</h3>
        <div className="bg-gray-50 p-4 rounded">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600">Payment Method:</p>
              <p className="font-medium text-gray-900">{invoiceData.payment.method}</p>
            </div>
            <div>
              <p className="text-gray-600">Bank Name:</p>
              <p className="font-medium text-gray-900">{invoiceData.payment.bankName}</p>
            </div>
            <div>
              <p className="text-gray-600">Account Holder:</p>
              <p className="font-medium text-gray-900">
                {invoiceData.payment.accountHolder}
              </p>
            </div>
            <div>
              <p className="text-gray-600">Account Number:</p>
              <p className="font-medium text-gray-900">
                {invoiceData.payment.accountNumber}
              </p>
            </div>
            <div>
              <p className="text-gray-600">IFSC Code:</p>
              <p className="font-medium text-gray-900">{invoiceData.payment.ifscCode}</p>
            </div>
            <div>
              <p className="text-gray-600">UPI ID:</p>
              <p className="font-medium text-gray-900">{invoiceData.payment.upiId}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-600">Thank you for your business!</p>
        <p className="text-xs text-gray-500 mt-2">
          
        </p>
      </div>
    </div>
  );
}

export default InvoicePreview;
