
import { useState } from "react";
import { CheckCircle2, Copy, Loader2, UserPlus } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

import { theme } from "@/utils/theme";
import {
  useCreateOfficer,
  useUpdateOfficer,
  useGetDepartments,
} from "../hooks/useOfficers";

type Department = {
  id: number;
  name: string;
};

type Officer = {
  id: number;
  name: string;
  student_id: string;
  department_id: number;
};

type OfficerPayload = {
  name: string;
  student_id: string;
  department_id: number;
};

type CreateOfficerResponse = {
  message: string;
  officer: Officer;
  temporaryPassword: string;
};

interface OfficerDialogProps {
  mode: "add" | "edit";
  officer?: Officer;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function OfficerDialog({
  mode,
  officer,
  open: controlledOpen,
  onOpenChange,
}: OfficerDialogProps) {
  const { data: departments = [], isLoading: loadingDepartments } =
    useGetDepartments();

  const {
    mutateAsync: createOfficer,
    isPending: isCreating,
  } = useCreateOfficer();

  const {
    mutateAsync: updateOfficer,
    isPending: isUpdating,
  } = useUpdateOfficer();

  const isEdit = mode === "edit";
  const isControlled = controlledOpen !== undefined;
  const isSubmitting = isCreating || isUpdating;

  const [internalOpen, setInternalOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);

  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [departmentId, setDepartmentId] = useState("");

  const [temporaryPassword, setTemporaryPassword] = useState("");
  const [error, setError] = useState("");
  const [copySuccess, setCopySuccess] = useState(false);

  const open = isControlled ? controlledOpen : internalOpen;

  const resetForm = () => {
    setName(officer?.name ?? "");
    setStudentId(officer?.student_id ?? "");
    setDepartmentId(
      officer?.department_id ? String(officer.department_id) : "",
    );
    setError("");
  };

  const handleOpenChange = (value: boolean) => {
    if (isSubmitting) return;

    if (value) {
      resetForm();
    } else {
      setError("");
    }

    if (!isControlled) {
      setInternalOpen(value);
    }

    onOpenChange?.(value);
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    setError("");

    if (!departmentId) {
      setError("Please select a department.");
      return;
    }

    const payload: OfficerPayload = {
      name: name.trim(),
      student_id: studentId.trim(),
      department_id: Number(departmentId),
    };

    try {
      if (isEdit && officer) {
        await updateOfficer({
          id: officer.id,
          data: payload,
        });

        handleOpenChange(false);
        return;
      }

      const response: CreateOfficerResponse =
        await createOfficer(payload);

      setTemporaryPassword(response.temporaryPassword);
      setCopySuccess(false);

      handleOpenChange(false);
      setSuccessOpen(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to save officer account. Please try again.",
      );
    }
  };

  const handleCopyPassword = async () => {
    try {
      await navigator.clipboard.writeText(temporaryPassword);
      setCopySuccess(true);
    } catch {
      setError("Unable to copy the temporary password.");
    }
  };

  const handleSuccessClose = (value: boolean) => {
    setSuccessOpen(value);

    if (!value) {
      setTemporaryPassword("");
      setCopySuccess(false);
    }
  };

  return (
    <>
      <Dialog open={open} onOpenChange={handleOpenChange}>
        {!isEdit && (
          <DialogTrigger asChild>
            <Button
              className={`h-10 gap-2 rounded-lg px-4 text-sm font-semibold text-white shadow-sm ${theme.gradient}`}
            >
              <UserPlus className="h-4 w-4" />
              Add Officer
            </Button>
          </DialogTrigger>
        )}

        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>
              {isEdit ? "Edit Officer" : "Add Officer"}
            </DialogTitle>

            <DialogDescription>
              {isEdit
                ? "Update the officer's account information."
                : "Create an officer account for student scanning and record management."}
            </DialogDescription>
          </DialogHeader>

          <Separator />

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Officer Information
              </h3>

              <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                {isEdit
                  ? "Modify the officer's account details."
                  : "Enter the student's information to create an officer account."}
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>

              <Input
                id="name"
                name="name"
                placeholder="Juan Dela Cruz"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="student_id">Student ID</Label>

              <Input
                id="student_id"
                name="student_id"
                placeholder="202600-0001"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                readOnly={isEdit}
                disabled={isSubmitting}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="department_id">Department</Label>

              <Select
                value={departmentId}
                onValueChange={setDepartmentId}
                disabled={isSubmitting || loadingDepartments}
              >
                <SelectTrigger id="department_id">
                  <SelectValue
                    placeholder={
                      loadingDepartments
                        ? "Loading departments..."
                        : "Select department"
                    }
                  />
                </SelectTrigger>

                <SelectContent>
                  {departments.map((department: Department) => (
                    <SelectItem
                      key={department.id}
                      value={String(department.id)}
                    >
                      {department.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}

            <DialogFooter className="pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
                disabled={isSubmitting}
                className="h-10 border-stone-200 text-sm dark:border-stone-800"
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={isSubmitting || loadingDepartments}
                className={`h-10 gap-2 text-sm font-semibold text-white ${theme.gradient}`}
              >
                {isSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}

                {isSubmitting
                  ? "Processing..."
                  : isEdit
                    ? "Save Changes"
                    : "Create Officer Account"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={successOpen} onOpenChange={handleSuccessClose}>
        <DialogContent className="sm:max-w-[420px]">
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-500/10">
              <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
            </div>

            <DialogHeader className="items-center space-y-2">
              <DialogTitle className="text-xl font-semibold">
                Account Created!
              </DialogTitle>

              <DialogDescription className="max-w-[300px] text-center">
                The SSG Officer account has been created successfully.
                Share the temporary password below with the officer.
              </DialogDescription>
            </DialogHeader>
          </div>

          <Separator />

          <div className="space-y-3">
            <Label htmlFor="temporary-password">
              Temporary Password
            </Label>

            <div className="flex items-center gap-2">
              <Input
                id="temporary-password"
                value={temporaryPassword}
                readOnly
                className="h-12 border-stone-200 bg-stone-50 text-center font-mono text-lg font-semibold tracking-wider dark:border-stone-800 dark:bg-stone-900"
              />

              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-12 w-12 shrink-0"
                onClick={handleCopyPassword}
                title="Copy temporary password"
              >
                {copySuccess ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </Button>
            </div>

            {copySuccess && (
              <p className="text-xs text-emerald-600 dark:text-emerald-400">
                Password copied to clipboard.
              </p>
            )}

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 dark:border-amber-500/20 dark:bg-amber-500/5">
              <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-300">
                The officer must change this password upon their first
                login. Closing this dialog will permanently clear the
                displayed password.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              onClick={() => handleSuccessClose(false)}
              className={`h-10 w-full text-white ${theme.gradient}`}
            >
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
