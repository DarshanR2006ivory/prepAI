import React, { useState } from 'react';
import {
  ShieldCheck,
  Users,
  GraduationCap,
  Award,
  Search,
  Filter,
  Download,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Mail,
  Send,
  Plus
} from 'lucide-react';
import { adminStudentCohort } from '../data/mockData';
import { AdminStudentStat } from '../types';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedStudent, setSelectedStudent] = useState<AdminStudentStat | null>(null);

  const totalStudents = adminStudentCohort.length;
  const readyStudents = adminStudentCohort.filter((s) => s.status === 'Ready' || s.status === 'Placed').length;
  const readyPct = totalStudents > 0 ? Math.round((readyStudents / totalStudents) * 100) : 0;
  const placedCount = adminStudentCohort.filter((s) => s.status === 'Placed').length;
  const atRiskCount = adminStudentCohort.filter((s) => s.status === 'At Risk').length;

  const filteredStudents = adminStudentCohort.filter((stu) => {
    const matchesSearch =
      stu.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stu.rollNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      stu.branch.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || stu.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleBroadcastDrive = () => {
    showToast('Campus Drive Broadcasted', 'Institutional assessment notifications dispatched to registered candidates.', 'success');
  };

  return (
    <div className="space-y-8 animate-fade-in text-[#1C1917]">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F4EFE6] border border-[#E7E2D9] text-[#78716C] text-xs font-mono uppercase tracking-wider mb-2">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Training & Placement Officer (TPO) Master Portal</span>
          </div>
          <h2 className="text-2xl font-serif italic text-[#1C1917] tracking-tight">College Placement Cell Admin Dashboard</h2>
          <p className="text-xs sm:text-sm text-[#57534E] mt-1 font-sans">
            Real-time batch placement readiness monitoring, student audit scores, and institutional hiring drive schedules.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleBroadcastDrive}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white font-medium text-xs font-mono transition-all shadow-xs"
          >
            <Send className="w-3.5 h-3.5 text-[#C2410C]" />
            <span>Broadcast Assessment to Batch</span>
          </button>
        </div>
      </div>

      {/* Cohort Key Performance Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-[#78716C] font-mono uppercase">
            <span>Total Enrolled Batch</span>
            <Users className="w-4 h-4 text-[#C2410C]" />
          </div>
          <div className="text-3xl font-serif font-bold text-[#1C1917]">{totalStudents}</div>
          <p className="text-[11px] text-[#78716C] font-sans">Active student cohort</p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-[#78716C] font-mono uppercase">
            <span>Placement Ready Tier</span>
            <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
          </div>
          <div className="text-3xl font-serif font-bold text-[#15803D]">{readyPct}%</div>
          <p className="text-[11px] text-[#57534E] font-sans">{readyStudents} students scored &gt; 80+ index</p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-[#78716C] font-mono uppercase">
            <span>Offers Secured</span>
            <Award className="w-4 h-4 text-[#C2410C]" />
          </div>
          <div className="text-3xl font-serif font-bold text-[#1C1917]">{placedCount}</div>
          <p className="text-[11px] text-[#78716C] font-sans">Pre-placement offers verified</p>
        </div>

        <div className="p-5 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-1">
          <div className="flex items-center justify-between text-xs text-[#78716C] font-mono uppercase">
            <span>At-Risk Remedials</span>
            <AlertTriangle className="w-4 h-4 text-[#B91C1C]" />
          </div>
          <div className="text-3xl font-serif font-bold text-[#B91C1C]">{atRiskCount}</div>
          <p className="text-[11px] text-[#78716C] font-sans">Assigned 1-on-1 mentor sessions</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="p-4 rounded-xl bg-white border border-[#E7E2D9] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search student by name, USN, or branch..."
            className="w-full pl-9 pr-4 py-2 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] text-xs text-[#1C1917] focus:outline-none focus:border-[#1C1917] placeholder:text-[#A8A29E] font-sans"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', 'Ready', 'Placed', 'In Progress', 'At Risk'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                statusFilter === st
                  ? 'bg-[#1C1917] text-white border border-[#1C1917]'
                  : 'bg-white text-[#57534E] border border-[#E7E2D9] hover:bg-[#F4EFE6]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Students Master Table */}
      <div className="p-6 rounded-xl bg-white border border-[#E7E2D9] shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-serif italic text-[#1C1917]">Student Placement Roster ({filteredStudents.length})</h3>
          <span className="text-xs text-[#78716C] font-mono">Department: All Engineering Branches</span>
        </div>

        {filteredStudents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="text-[11px] font-mono text-[#78716C] uppercase bg-[#FAF8F5] border-b border-[#E7E2D9]">
                <tr>
                  <th className="p-3">Candidate Name</th>
                  <th className="p-3">Roll No (USN)</th>
                  <th className="p-3">Branch</th>
                  <th className="p-3">CGPA</th>
                  <th className="p-3">Placement Score</th>
                  <th className="p-3">Mocks Completed</th>
                  <th className="p-3">Placement Status</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E7E2D9]">
                {filteredStudents.map((stu) => (
                  <tr key={stu.id} className="hover:bg-[#FAF8F5] transition-colors">
                    <td className="p-3 font-sans font-medium text-[#1C1917]">
                      <div className="flex items-center gap-2">
                        <span>{stu.name}</span>
                        {stu.companyOffers && stu.companyOffers.length > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-[#FAF5EE] text-[#C2410C] border border-[#E7E2D9] text-[10px] font-mono">
                            ★ Offer
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="p-3 font-mono text-[#57534E]">{stu.rollNo}</td>
                    <td className="p-3 text-[#78716C] font-sans">{stu.branch}</td>
                    <td className="p-3 font-mono font-bold text-[#1C1917]">{stu.cgpa}</td>
                    <td className="p-3 font-mono font-bold text-[#15803D]">{stu.placementScore}/100</td>
                    <td className="p-3 text-[#57534E] font-mono">{stu.mockInterviewsCompleted} Mocks</td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded text-[10px] font-mono ${
                          stu.status === 'Placed'
                            ? 'bg-[#FAF5EE] text-[#C2410C] border border-[#E7E2D9]'
                            : stu.status === 'Ready'
                            ? 'bg-[#F0FDF4] text-[#15803D] border border-[#DCFCE7]'
                            : stu.status === 'In Progress'
                            ? 'bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]'
                            : 'bg-[#FEF2F2] text-[#B91C1C] border border-[#FEE2E2]'
                        }`}
                      >
                        {stu.status}
                      </span>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => setSelectedStudent(stu)}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#1C1917] hover:text-white text-[#1C1917] text-xs font-mono border border-[#E7E2D9] transition-colors"
                      >
                        View Dossier
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center rounded-lg bg-[#FAF8F5] border border-[#E7E2D9] space-y-2">
            <Users className="w-8 h-8 text-[#A8A29E] mx-auto mb-2 opacity-60" />
            <p className="text-sm font-serif italic text-[#1C1917]">No candidate records registered in this view</p>
            <p className="text-xs text-[#78716C]">
              New candidates registered through the student portal will appear in this administrative roster.
            </p>
          </div>
        )}
      </div>

      {/* Student Dossier Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white border border-[#E7E2D9] rounded-xl p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E2D9]">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F4EFE6] text-[#57534E] border border-[#E7E2D9]">
                  {selectedStudent.branch} • {selectedStudent.rollNo}
                </span>
                <h4 className="text-base font-serif font-bold text-[#1C1917] mt-1">{selectedStudent.name}</h4>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="text-[#78716C] hover:text-[#1C1917] text-sm"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9]">
                <span className="text-[#78716C] block text-[10px] font-mono">CGPA</span>
                <strong className="text-base font-serif font-bold text-[#1C1917]">{selectedStudent.cgpa}</strong>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9]">
                <span className="text-[#78716C] block text-[10px] font-mono">Placement Score</span>
                <strong className="text-base font-serif font-bold text-[#15803D]">{selectedStudent.placementScore}%</strong>
              </div>
              <div className="p-3 rounded-lg bg-[#FAF8F5] border border-[#E7E2D9]">
                <span className="text-[#78716C] block text-[10px] font-mono">Total Tests</span>
                <strong className="text-base font-serif font-bold text-[#C2410C]">{selectedStudent.testsTaken}</strong>
              </div>
            </div>

            {selectedStudent.companyOffers && selectedStudent.companyOffers.length > 0 && (
              <div className="p-3 rounded-lg bg-[#FAF5EE] border border-[#E7E2D9] text-xs text-[#57534E] font-sans">
                <strong className="text-[#1C1917]">Secured Offers:</strong> {selectedStudent.companyOffers.join(', ')}
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => {
                  showToast('Reminder Dispatched', `Placement drill reminder sent to ${selectedStudent.name}`, 'info');
                  setSelectedStudent(null);
                }}
                className="px-4 py-2 rounded-lg bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-mono"
              >
                Send Personalized Assessment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
