import { useState } from 'react';
import { Plus, Download, Search, DollarSign, Clock, CheckCircle, AlertCircle, FileText, Send } from 'lucide-react';
import StatusBadge from '../components/ui/StatusBadge';
import Modal from '../components/ui/Modal';
import { mockInvoices, mockTrips, mockBrokers } from '../data/mockData';
import type { Invoice } from '../types';

function InvoiceDetail({ invoice }: { invoice: Invoice }) {
  const broker = mockBrokers.find(b => b.id === invoice.brokerId);
  const trips = mockTrips.filter(t => invoice.trips.includes(t.id));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">{invoice.invoiceNumber}</h3>
          <StatusBadge status={invoice.status} />
        </div>
        <div className="text-right">
          <p className="text-3xl font-bold text-gray-900">${invoice.total.toFixed(2)}</p>
          {invoice.status === 'paid' && (
            <p className="text-sm text-green-600 font-medium">Paid {invoice.paidDate}</p>
          )}
          {invoice.status === 'overdue' && (
            <p className="text-sm text-red-600 font-medium">Overdue since {invoice.dateDue}</p>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-4 text-sm bg-gray-50 rounded-xl p-4">
        <div><span className="text-gray-500">Broker</span><p className="font-medium mt-0.5">{invoice.brokerName}</p></div>
        <div><span className="text-gray-500">Contact</span><p className="font-medium mt-0.5">{broker?.contactEmail}</p></div>
        <div><span className="text-gray-500">Date Issued</span><p className="font-medium mt-0.5">{invoice.dateIssued}</p></div>
        <div><span className="text-gray-500">Due Date</span><p className="font-medium mt-0.5">{invoice.dateDue}</p></div>
        <div><span className="text-gray-500">Subtotal</span><p className="font-medium mt-0.5">${invoice.subtotal.toFixed(2)}</p></div>
        <div><span className="text-gray-500">Balance Due</span>
          <p className={`font-bold mt-0.5 ${invoice.status === 'paid' ? 'text-green-600' : 'text-gray-900'}`}>
            ${(invoice.total - invoice.paidAmount).toFixed(2)}
          </p>
        </div>
      </div>

      {/* Line items */}
      {trips.length > 0 && (
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Trip Line Items</p>
          <div className="border border-gray-200 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-3 py-2 text-xs text-gray-500 font-medium">Trip ID</th>
                  <th className="text-left px-3 py-2 text-xs text-gray-500 font-medium">Patient</th>
                  <th className="text-left px-3 py-2 text-xs text-gray-500 font-medium">Date</th>
                  <th className="text-right px-3 py-2 text-xs text-gray-500 font-medium">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {trips.map(t => (
                  <tr key={t.id}>
                    <td className="px-3 py-2 font-mono text-xs">{t.brokerTripId}</td>
                    <td className="px-3 py-2">{t.patientName}</td>
                    <td className="px-3 py-2 text-gray-500">{t.scheduledDate}</td>
                    <td className="px-3 py-2 text-right font-medium">${t.totalAmount.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-50">
                <tr>
                  <td colSpan={3} className="px-3 py-2 text-right font-semibold">Total</td>
                  <td className="px-3 py-2 text-right font-bold">${invoice.total.toFixed(2)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      <div className="flex gap-2 pt-2">
        {invoice.status !== 'paid' && (
          <button className="btn-primary flex-1 gap-2"><Send className="w-4 h-4" /> Send Invoice</button>
        )}
        <button className="btn-secondary gap-2"><Download className="w-4 h-4" /> Download PDF</button>
        {invoice.status !== 'paid' && (
          <button className="btn-success gap-2"><CheckCircle className="w-4 h-4" /> Mark Paid</button>
        )}
      </div>
    </div>
  );
}

export default function Billing() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<Invoice | null>(null);
  const [showNew, setShowNew] = useState(false);

  const filtered = mockInvoices.filter(inv => {
    const matchStatus = statusFilter === 'all' || inv.status === statusFilter;
    const q = search.toLowerCase();
    return matchStatus && (!q || inv.invoiceNumber.toLowerCase().includes(q) || inv.brokerName.toLowerCase().includes(q));
  });

  const totalPaid = mockInvoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.paidAmount, 0);
  const totalPending = mockInvoices.filter(i => ['sent', 'draft'].includes(i.status)).reduce((s, i) => s + i.total, 0);
  const totalOverdue = mockInvoices.filter(i => i.status === 'overdue').reduce((s, i) => s + i.total, 0);

  const statusColors: Record<string, string> = {
    draft: 'bg-gray-100 border-gray-200',
    sent: 'bg-blue-50 border-blue-200',
    paid: 'bg-green-50 border-green-200',
    overdue: 'bg-red-50 border-red-200',
    disputed: 'bg-orange-50 border-orange-200',
  };

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-1"><DollarSign className="w-4 h-4 text-green-600" /><span className="text-xs text-gray-500">Paid This Month</span></div>
          <p className="text-2xl font-bold text-green-700">${totalPaid.toFixed(2)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-1"><Clock className="w-4 h-4 text-blue-600" /><span className="text-xs text-gray-500">Pending</span></div>
          <p className="text-2xl font-bold text-blue-700">${totalPending.toFixed(2)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-1"><AlertCircle className="w-4 h-4 text-red-500" /><span className="text-xs text-gray-500">Overdue</span></div>
          <p className="text-2xl font-bold text-red-600">${totalOverdue.toFixed(2)}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-1"><FileText className="w-4 h-4 text-gray-500" /><span className="text-xs text-gray-500">Total Invoices</span></div>
          <p className="text-2xl font-bold text-gray-900">{mockInvoices.length}</p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input type="text" placeholder="Search invoices…" className="input pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input w-auto" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="draft">Draft</option>
          <option value="sent">Sent</option>
          <option value="paid">Paid</option>
          <option value="overdue">Overdue</option>
          <option value="disputed">Disputed</option>
        </select>
        <button className="btn-secondary gap-2"><Download className="w-4 h-4" /> Export</button>
        <button onClick={() => setShowNew(true)} className="btn-primary gap-2"><Plus className="w-4 h-4" /> New Invoice</button>
      </div>

      {/* Invoice list */}
      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50">
              <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Invoice #</th>
              <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Broker</th>
              <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium hidden sm:table-cell">Issued</th>
              <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium hidden md:table-cell">Due</th>
              <th className="text-left px-4 py-3 text-xs text-gray-500 font-medium">Status</th>
              <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">Amount</th>
              <th className="text-right px-4 py-3 text-xs text-gray-500 font-medium">Balance</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(inv => (
              <tr
                key={inv.id}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => setSelected(inv)}
              >
                <td className="px-4 py-3 font-mono font-medium text-blue-700">{inv.invoiceNumber}</td>
                <td className="px-4 py-3 font-medium text-gray-900">{inv.brokerName}</td>
                <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{inv.dateIssued}</td>
                <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{inv.dateDue}</td>
                <td className="px-4 py-3"><StatusBadge status={inv.status} /></td>
                <td className="px-4 py-3 text-right font-medium">${inv.total.toFixed(2)}</td>
                <td className="px-4 py-3 text-right font-bold">
                  <span className={inv.status === 'paid' ? 'text-green-600' : inv.status === 'overdue' ? 'text-red-600' : 'text-gray-900'}>
                    ${(inv.total - inv.paidAmount).toFixed(2)}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs text-blue-600 hover:underline">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div className="p-12 text-center text-gray-400">No invoices found.</div>
        )}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={`Invoice ${selected?.invoiceNumber ?? ''}`} size="lg">
        {selected && <InvoiceDetail invoice={selected} />}
      </Modal>

      <Modal open={showNew} onClose={() => setShowNew(false)} title="Create New Invoice" size="lg">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Broker</label>
              <select className="input">
                {mockBrokers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
              </select>
            </div>
            <div><label className="text-xs text-gray-500 mb-1 block">Invoice #</label><input className="input" defaultValue="GMT-2026-0424" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Issue Date</label><input className="input" type="date" defaultValue="2026-05-06" /></div>
            <div><label className="text-xs text-gray-500 mb-1 block">Due Date</label><input className="input" type="date" defaultValue="2026-06-06" /></div>
          </div>
          <div>
            <label className="text-xs text-gray-500 mb-1 block">Select Trips to Include</label>
            <div className="space-y-2 max-h-48 overflow-y-auto border border-gray-200 rounded-lg p-2">
              {mockTrips.filter(t => t.status === 'completed').map(t => (
                <label key={t.id} className="flex items-center gap-3 p-2 rounded hover:bg-gray-50 cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  <div className="flex-1 text-sm">
                    <p className="font-medium">{t.patientName} — {t.brokerTripId}</p>
                    <p className="text-xs text-gray-500">{t.scheduledDate} · ${t.totalAmount.toFixed(2)}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
          <div><label className="text-xs text-gray-500 mb-1 block">Notes</label><textarea className="input" rows={2} placeholder="Payment terms, notes…" /></div>
          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1" onClick={() => setShowNew(false)}>Create Invoice</button>
            <button className="btn-secondary" onClick={() => setShowNew(false)}>Cancel</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
