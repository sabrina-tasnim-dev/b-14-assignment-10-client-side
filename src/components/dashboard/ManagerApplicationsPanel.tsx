"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { EyeIcon, InboxIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Toast, type ToastState } from "@/components/shared/Toast";
import {
  fetchManagerApplication,
  fetchManagerApplications,
  reviewManagerApplication,
} from "@/lib/api/managerApplications";
import type { ManagerApplication } from "@/lib/api/managerApplications";
import { DataPanel } from "./DataPanel";
import {
  APPLICATION_STATUS_CLASSES,
  formatDate,
  formatStatus,
} from "./format";

const REVIEW_NOTE_MAX_LENGTH = 500;

type ReviewStatus = "approved" | "rejected";

function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-lg bg-brand-cream/70 px-3 py-2.5 ring-1 ring-brand-forest/10">
      <dt className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-brand-charcoal">{children}</dd>
    </div>
  );
}

export function ManagerApplicationsPanel() {
  const [applications, setApplications] = useState<ManagerApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [detail, setDetail] = useState<ManagerApplication | null>(null);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [detailReloadKey, setDetailReloadKey] = useState(0);

  const [reviewNote, setReviewNote] = useState("");
  const [reviewing, setReviewing] = useState<ReviewStatus | null>(null);
  const [toast, setToast] = useState<ToastState>(null);

  const refetch = useCallback(() => {
    setReloadKey((key) => key + 1);
  }, []);

  const refetchDetail = useCallback(() => {
    setDetailReloadKey((key) => key + 1);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    let active = true;

    fetchManagerApplications()
      .then((list) => {
        if (active) {
          setApplications(list);
          setError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load manager applications"
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!selectedId) return;

    let active = true;

    fetchManagerApplication(selectedId)
      .then((application) => {
        if (active) {
          setDetail(application);
          setDetailError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setDetailError(
            err instanceof Error
              ? err.message
              : "Failed to load the application."
          );
        }
      });

    return () => {
      active = false;
    };
  }, [selectedId, detailReloadKey]);

  function openApplication(application: ManagerApplication) {
    setReviewNote("");
    setDetail(null);
    setDetailError(null);
    setSelectedId(application.id);
  }

  function handleDialogOpenChange(open: boolean) {
    if (open || reviewing) return;
    setSelectedId(null);
  }

  async function submitReview(status: ReviewStatus) {
    if (!detail || reviewing) return;

    setReviewing(status);

    try {
      const note = reviewNote.trim();
      const message = await reviewManagerApplication(detail.id, {
        status,
        ...(note ? { reviewNote: note } : {}),
      });

      setToast({ kind: "success", message });
      setSelectedId(null);
      refetch();
    } catch (err) {
      setToast({
        kind: "error",
        message:
          err instanceof Error
            ? err.message
            : "Failed to review the application.",
      });
      refetchDetail();
    } finally {
      setReviewing(null);
    }
  }

  const isPending = detail?.status === "pending";
  const detailLoading = selectedId !== null && !detail && !detailError;

  return (
    <>
      <DataPanel
        loading={loading}
        loadingLabel="Loading manager applications"
        error={error}
        onRetry={refetch}
        isEmpty={applications.length === 0}
        emptyIcon={InboxIcon}
        emptyTitle="No manager applications yet"
        emptyDescription="Requests from customers who apply to become a Catering Manager will appear here."
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Applicant</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Submitted</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((application) => (
              <TableRow key={application.id}>
                <TableCell className="font-medium text-brand-charcoal">
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    {application.applicantName}
                    {application.applicantExists === false && (
                      <Badge
                        variant="outline"
                        className="border-destructive/40 text-destructive"
                      >
                        Account missing
                      </Badge>
                    )}
                  </span>
                </TableCell>
                <TableCell className="max-w-48 truncate text-muted-foreground">
                  {application.applicantEmail}
                </TableCell>
                <TableCell className="max-w-56 truncate text-muted-foreground">
                  {application.message || "—"}
                </TableCell>
                <TableCell className="whitespace-nowrap">
                  {formatDate(application.createdAt)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      APPLICATION_STATUS_CLASSES[application.status]
                    }
                  >
                    {formatStatus(application.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`View application from ${application.applicantName}`}
                    onClick={() => openApplication(application)}
                  >
                    <EyeIcon />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DataPanel>

      <Dialog open={selectedId !== null} onOpenChange={handleDialogOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Manager application</DialogTitle>
            <DialogDescription>
              Review this customer&apos;s request to become a Catering Manager.
            </DialogDescription>
          </DialogHeader>

          {detailLoading ? (
            <p role="status" className="text-sm text-muted-foreground">
              Loading application…
            </p>
          ) : detailError ? (
            <div className="space-y-3">
              <p
                role="alert"
                className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
              >
                {detailError}
              </p>
              <Button variant="outline" size="sm" onClick={refetchDetail}>
                Try again
              </Button>
            </div>
          ) : detail ? (
            <div className="space-y-3">
              <dl className="grid gap-2 sm:grid-cols-2">
                <DetailRow label="Applicant">
                  {detail.applicantName}
                </DetailRow>
                <DetailRow label="Email">{detail.applicantEmail}</DetailRow>
                <DetailRow label="Submitted">
                  {formatDate(detail.createdAt)}
                </DetailRow>
                <DetailRow label="Status">
                  <Badge
                    variant="outline"
                    className={APPLICATION_STATUS_CLASSES[detail.status]}
                  >
                    {formatStatus(detail.status)}
                  </Badge>
                </DetailRow>
              </dl>

              {detail.applicantExists === false && (
                <p
                  role="alert"
                  className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
                >
                  The applicant&apos;s account no longer exists, so this
                  application cannot be approved. You can still reject it.
                </p>
              )}

              <div className="rounded-lg bg-brand-cream/70 px-3 py-2.5 ring-1 ring-brand-forest/10">
                <p className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                  Message
                </p>
                <p className="mt-1 text-sm whitespace-pre-wrap text-brand-charcoal">
                  {detail.message?.trim()
                    ? detail.message
                    : "No message was included with this application."}
                </p>
              </div>

              {detail.status !== "pending" &&
                (detail.reviewedAt || detail.reviewNote) && (
                  <div className="rounded-lg bg-brand-cream/70 px-3 py-2.5 ring-1 ring-brand-forest/10">
                    <p className="text-xs font-semibold tracking-wider text-brand-forest/80 uppercase">
                      Review
                    </p>
                    <p className="mt-1 text-sm whitespace-pre-wrap text-brand-charcoal">
                      {detail.reviewedAt
                        ? `Reviewed ${formatDate(detail.reviewedAt)}.`
                        : "Reviewed."}
                      {detail.reviewNote ? ` ${detail.reviewNote}` : ""}
                    </p>
                  </div>
                )}

              {isPending && (
                <div className="space-y-1.5">
                  <label
                    htmlFor="manager-application-review-note"
                    className="text-sm font-medium text-brand-charcoal"
                  >
                    Review note{" "}
                    <span className="font-normal text-muted-foreground">
                      (optional)
                    </span>
                  </label>
                  <Textarea
                    id="manager-application-review-note"
                    value={reviewNote}
                    onChange={(event) => setReviewNote(event.target.value)}
                    maxLength={REVIEW_NOTE_MAX_LENGTH}
                    rows={3}
                    disabled={reviewing !== null}
                    placeholder="Add a note for this decision"
                    aria-describedby="manager-application-review-note-hint"
                  />
                  <p
                    id="manager-application-review-note-hint"
                    className="text-xs text-muted-foreground"
                  >
                    {reviewNote.length}/{REVIEW_NOTE_MAX_LENGTH} — approving
                    automatically promotes the applicant to Manager.
                  </p>
                </div>
              )}
            </div>
          ) : null}

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => handleDialogOpenChange(false)}
              disabled={reviewing !== null}
            >
              {isPending ? "Cancel" : "Close"}
            </Button>
            {isPending && detail && (
              <>
                <Button
                  variant="destructive"
                  onClick={() => submitReview("rejected")}
                  disabled={reviewing !== null}
                >
                  {reviewing === "rejected" ? "Rejecting…" : "Reject"}
                </Button>
                <Button
                  onClick={() => submitReview("approved")}
                  disabled={
                    reviewing !== null || detail.applicantExists === false
                  }
                  title={
                    detail.applicantExists === false
                      ? "The applicant's account no longer exists"
                      : undefined
                  }
                >
                  {reviewing === "approved" ? "Approving…" : "Approve"}
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Toast toast={toast} onDismiss={dismissToast} />
    </>
  );
}
