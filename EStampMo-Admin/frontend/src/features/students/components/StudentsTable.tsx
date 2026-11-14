
import { useMemo, useState } from "react";
import { Check, Eye, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { StudentResponse } from "../types/StudentTypes";

interface StudentTableProps {
  students: StudentResponse[];
  isLoading?: boolean;
  onView?: (student: StudentResponse) => void;
  onMarkPaid?: (student: StudentResponse) => void;
  onDelete?: (student: StudentResponse) => void;
}

const STUDENTS_PER_PAGE = 6;

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const formatYearLevel = (year: string) => {
  const value = Number(year);

  if (!Number.isInteger(value)) {
    return `${year} Year`;
  }

  const suffix =
    value % 100 >= 11 && value % 100 <= 13
      ? "th"
      : ({ 1: "st", 2: "nd", 3: "rd" }[value % 10] ?? "th");

  return `${value}${suffix} Year`;
};

export default function StudentTable({
  students,
  isLoading = false,
  onView,
  onMarkPaid,
  onDelete,
}: StudentTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(
    1,
    Math.ceil(students.length / STUDENTS_PER_PAGE),
  );

  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedStudents = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * STUDENTS_PER_PAGE;

    return students.slice(startIndex, startIndex + STUDENTS_PER_PAGE);
  }, [students, safeCurrentPage]);

  const startIndex =
    students.length === 0
      ? 0
      : (safeCurrentPage - 1) * STUDENTS_PER_PAGE + 1;

  const endIndex = Math.min(
    safeCurrentPage * STUDENTS_PER_PAGE,
    students.length,
  );

  const getPageNumbers = () => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    if (safeCurrentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (safeCurrentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      safeCurrentPage - 1,
      safeCurrentPage,
      safeCurrentPage + 1,
      "...",
      totalPages,
    ];
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === safeCurrentPage) {
      return;
    }

    setCurrentPage(page);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-stone-800 dark:bg-stone-950">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px]">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50/80 dark:border-stone-800 dark:bg-stone-900/50">
              <th className="px-6 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Student
              </th>
              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Program
              </th>
              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Year & Section
              </th>
              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Flag Schedule
              </th>
              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Total Fines
              </th>
              <th className="px-6 py-3.5 text-center text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
            {isLoading ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-6 py-12 text-center text-sm text-stone-500 dark:text-stone-400"
                >
                  Loading students...
                </td>
              </tr>
            ) : (
              <>
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="group transition-colors hover:bg-stone-50/70 dark:hover:bg-stone-900/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-bold text-violet-700 dark:bg-violet-950/50 dark:text-violet-400">
                          {getInitials(student.name)}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-stone-900 dark:text-stone-100">
                            {student.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[11px] text-stone-400 dark:text-stone-500">
                            {student.studentId}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                        {student.program}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="whitespace-nowrap text-sm font-semibold text-stone-800 dark:text-stone-200">
                          {formatYearLevel(student.year)}
                        </span>
                        <span className="text-stone-300 dark:text-stone-700">
                          /
                        </span>
                        <span className="inline-flex items-center rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-medium text-stone-600 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-300">
                          {student.section}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-md bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                        {student.flagSchedule}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex flex-col items-start gap-1">
                        <span className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                          ₱
                          {student.totalFines.toLocaleString("en-PH", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>

                        {student.totalFines > 0 && (
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              student.fineStatus === "Paid"
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400"
                                : "bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-400"
                            }`}
                          >
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${
                                student.fineStatus === "Paid"
                                  ? "bg-emerald-500"
                                  : "bg-red-500"
                              }`}
                            />
                            {student.fineStatus}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center">
                        <div className="flex items-center rounded-lg border border-stone-200 bg-white p-0.5 shadow-sm dark:border-stone-800 dark:bg-stone-900">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => onView?.(student)}
                            className="h-8 w-8 rounded-md text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                          >
                            <Eye className="h-4 w-4" />
                            <span className="sr-only">View student</span>
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            disabled={
                              student.totalFines <= 0 ||
                              student.fineStatus === "Paid"
                            }
                            onClick={() => onMarkPaid?.(student)}
                            className="h-8 w-8 rounded-md text-stone-500 hover:bg-emerald-50 hover:text-emerald-600 disabled:cursor-not-allowed disabled:opacity-40 dark:text-stone-400 dark:hover:bg-emerald-950/30 dark:hover:text-emerald-400"
                          >
                            <Check className="h-4 w-4" />
                            <span className="sr-only">Mark fine as paid</span>
                          </Button>

                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => onDelete?.(student)}
                            className="h-8 w-8 rounded-md text-stone-500 hover:bg-red-50 hover:text-red-600 dark:text-stone-400 dark:hover:bg-red-950/30 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-4 w-4" />
                            <span className="sr-only">Delete student</span>
                          </Button>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}

                {paginatedStudents.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-12 text-center text-sm text-stone-500 dark:text-stone-400"
                    >
                      No students found.
                    </td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 border-t border-stone-200 px-6 py-4 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800">
        <p className="text-xs text-stone-500 dark:text-stone-400">
          Showing{" "}
          <span className="font-semibold text-stone-700 dark:text-stone-300">
            {startIndex}–{endIndex}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-stone-700 dark:text-stone-300">
            {students.length.toLocaleString()}
          </span>{" "}
          students
        </p>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={safeCurrentPage === 1 || isLoading}
            onClick={() => handlePageChange(safeCurrentPage - 1)}
            className="h-8 w-8 rounded-lg border-stone-200 text-stone-500 dark:border-stone-800 dark:text-stone-400"
          >
            <span className="text-base">‹</span>
            <span className="sr-only">Previous page</span>
          </Button>

          {getPageNumbers().map((page, index) =>
            page === "..." ? (
              <span
                key={`ellipsis-${index}`}
                className="px-1 text-xs text-stone-400"
              >
                ...
              </span>
            ) : (
              <Button
                key={page}
                type="button"
                variant="ghost"
                size="sm"
                disabled={isLoading}
                onClick={() => handlePageChange(Number(page))}
                className={`h-8 min-w-8 rounded-lg px-2 text-xs font-medium ${
                  safeCurrentPage === page
                    ? "bg-violet-600 font-semibold text-white hover:bg-violet-700 hover:text-white"
                    : "text-stone-500 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-800 dark:hover:text-stone-100"
                }`}
              >
                {page}
              </Button>
            ),
          )}

          <Button
            type="button"
            variant="outline"
            size="icon"
            disabled={safeCurrentPage === totalPages || isLoading}
            onClick={() => handlePageChange(safeCurrentPage + 1)}
            className="h-8 w-8 rounded-lg border-stone-200 text-stone-500 dark:border-stone-800 dark:text-stone-400"
          >
            <span className="text-base">›</span>
            <span className="sr-only">Next page</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
