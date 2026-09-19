import React, { useState } from 'react';
import { Search, Download, Filter, Check, IndianRupee, FileText } from 'lucide-react';
import { useAdminStore } from '../../hooks/useAdminStore';
import type { PaymentStatus, AttendanceStatus } from '../../types';

export const ParticipantsTable: React.FC = () => {
  const {
    filteredParticipants,
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    filterAttendance,
    setFilterAttendance,
    markCashReceived,
    checkIn,
    checkOut,
    exportCSV,
  } = useAdminStore();

  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getStatusBadge = (status: PaymentStatus) => {
    if (status === 'VERIFIED') {
      return (
        <span className="px-2.5 py-1 rounded-full bg-teal-950/60 text-teal-300 border border-teal-700/50 text-xs font-mono font-bold">
          VERIFIED
        </span>
      );
    }
    return (
      <span className="px-2.5 py-1 rounded-full bg-orange-950/60 text-orange-300 border border-orange-700/50 text-xs font-mono font-bold">
        PENDING CASH
      </span>
    );
  };

  const getAttendanceBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'CHECKED_IN':
        return (
          <span className="px-2.5 py-1 rounded-full bg-amber-950/60 text-amber-300 border border-amber-700/50 text-xs font-mono font-bold">
            INSIDE
          </span>
        );
      case 'CHECKED_OUT':
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono">
            LEFT
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-800/50 text-slate-400 border border-slate-700/50 text-xs font-mono">
            NOT ARRIVED
          </span>
        );
    }
  };

  return (
    <div className="bg-[#12192B] border border-slate-800 rounded-2xl overflow-hidden shadow-md">
      {/* Toolbar */}
      <div className="p-4 border-b border-slate-800 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
        <div className="relative flex-1 max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input
            type="text"
            placeholder="Search name, pass ID, cash token..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#080D18] border border-slate-700 rounded-xl py-2 pl-9 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
          <div className="flex items-center gap-2 bg-[#080D18] border border-slate-700 rounded-xl px-3 py-1.5">
            <Filter size={14} className="text-slate-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as PaymentStatus | 'ALL')}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none border-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#12192B]">All Payments</option>
              <option value="PENDING_CASH" className="bg-[#12192B]">Pending Cash</option>
              <option value="VERIFIED" className="bg-[#12192B]">Verified</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-[#080D18] border border-slate-700 rounded-xl px-3 py-1.5">
            <Filter size={14} className="text-slate-400" />
            <select
              value={filterAttendance}
              onChange={(e) => setFilterAttendance(e.target.value as AttendanceStatus | 'ALL')}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none border-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#12192B]">All Status</option>
              <option value="NOT_ARRIVED" className="bg-[#12192B]">Not Arrived</option>
              <option value="CHECKED_IN" className="bg-[#12192B]">Inside</option>
              <option value="CHECKED_OUT" className="bg-[#12192B]">Left</option>
            </select>
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-teal-600/20 hover:bg-teal-600/30 border border-teal-500/40 text-teal-300 py-1.5 px-3.5 rounded-xl text-xs font-mono font-bold transition-colors"
          >
            <Download size={14} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#080D18] text-slate-400 text-xs font-mono uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3.5 px-4 font-semibold">Pass ID / Token</th>
              <th className="py-3.5 px-4 font-semibold">Attendee Info</th>
              <th className="py-3.5 px-4 font-semibold">Category</th>
              <th className="py-3.5 px-4 font-semibold">Payment</th>
              <th className="py-3.5 px-4 font-semibold">Status</th>
              <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-sm">
            {filteredParticipants.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-12 text-slate-500">
                  <FileText size={40} className="mx-auto mb-3 opacity-30" />
                  No participants found matching your criteria.
                </td>
              </tr>
            ) : (
              filteredParticipants.map((p) => (
                <React.Fragment key={p.id}>
                  <tr
                    className="hover:bg-slate-800/40 transition-colors cursor-pointer"
                    onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}
                  >
                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="font-mono font-bold text-white text-xs">{p.passId}</span>
                        <span className="font-mono text-[11px] text-orange-400">{p.cashToken}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-col">
                        <span className="font-semibold text-white">{p.name}</span>
                        <span className="text-xs text-slate-400">{p.contact} · {p.college}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-xs text-slate-300 font-medium">{p.passCategory}</span>
                    </td>
                    <td className="py-3 px-4">{getStatusBadge(p.paymentStatus)}</td>
                    <td className="py-3 px-4">{getAttendanceBadge(p.attendance)}</td>
                    <td className="py-3 px-4 text-right">
                       <button 
                         className="text-xs px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors font-medium"
                         onClick={(e) => { e.stopPropagation(); setExpandedId(expandedId === p.id ? null : p.id); }}
                       >
                         {expandedId === p.id ? 'Close' : 'Manage'}
                       </button>
                    </td>
                  </tr>
                  
                  {/* Expanded Actions Row */}
                  {expandedId === p.id && (
                    <tr className="bg-[#080D18]/80 border-b border-slate-800">
                      <td colSpan={6} className="p-4">
                         <div className="flex flex-wrap items-center justify-end gap-3">
                            {p.paymentStatus === 'PENDING_CASH' && (
                               <button
                                 onClick={() => markCashReceived(p.id)}
                                 className="flex items-center gap-1.5 px-4 py-2 bg-teal-600 text-white hover:bg-teal-500 rounded-lg text-xs font-bold transition-colors shadow-sm"
                               >
                                 <IndianRupee size={14} />
                                 Mark Cash Received & Verify
                               </button>
                            )}
                            
                            {p.paymentStatus === 'VERIFIED' && p.attendance !== 'CHECKED_IN' && (
                               <button
                                 onClick={() => checkIn(p.id)}
                                 className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 rounded-lg text-xs transition-colors shadow-sm"
                               >
                                 <Check size={14} />
                                 Check In Door Entry
                               </button>
                            )}

                            {p.attendance === 'CHECKED_IN' && (
                               <button
                                 onClick={() => checkOut(p.id)}
                                 className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700 rounded-lg text-xs font-medium transition-colors"
                               >
                                 Mark Check Out
                               </button>
                            )}
                         </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
