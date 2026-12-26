
"use client";

import { uploadImage } from "@/lib/api/upload";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  createPackage,
  fetchCategories,
  updatePackage,
  type PackagePayload,
} from "@/lib/api/packages";
import type { Category, Package } from "@/types";
import Image from "next/image";

type FormValues = {
  name: string;
  description: string;
  categoryId: string;
  pricePerPerson: string;
  minimumGuests: string;
  status: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type PackageFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pkg?: Package | null;
  onSaved: (message: string) => void;
};

const emptyValues: FormValues = {
  name: "",
  description: "",
  categoryId: "",
  pricePerPerson: "",
  minimumGuests: "",
  status: "published",
};

function toFormValues(pkg: Package): FormValues {
  return {
    name: pkg.name,
    description: pkg.description,
    categoryId: pkg.categoryId,
    pricePerPerson: String(pkg.pricePerPerson),
    minimumGuests:
      pkg.minimumGuests !== undefined ? String(pkg.minimumGuests) : "",
    status: pkg.status === "draft" ? "draft" : "published",
  };
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const price = values.pricePerPerson.trim();
  const minimumGuests = values.minimumGuests.trim();

  if (!values.name.trim()) {
    errors.name = "Please enter a package name.";
  }

  if (!values.description.trim()) {
    errors.description = "Please enter a package description.";
  }

  if (!values.categoryId) {
    errors.categoryId = "Please choose a category.";
  }

  if (!price) {
    errors.pricePerPerson = "Please enter a price per person.";
  } else if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
    errors.pricePerPerson = "Price must be a number greater than 0.";
  }

  if (
    minimumGuests &&
    (!/^\d+$/.test(minimumGuests) || Number(minimumGuests) < 1)
  ) {
    errors.minimumGuests =
      "Minimum guests must be a whole number of at least 1.";
  }

  return errors;
}

function FieldError({
  id,
  message,
}: {
  id: string;
  message?: string;
}) {
  if (!message) return null;

  return (
    <p id={id} role="alert" className="text-xs text-destructive">
      {message}
    </p>
  );
}

export function PackageFormDialog({
  open,
  onOpenChange,
  pkg,
  onSaved,
}: PackageFormDialogProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<FormValues>(
    pkg ? toFormValues(pkg) : emptyValues
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [categoriesReload, setCategoriesReload] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(pkg?.image ?? "");

  // Load categories
  useEffect(() => {
    let active = true;

    fetchCategories()
      .then((list) => {
        if (active) {
          setCategories(list);
          setCategoriesLoading(false);
          setCategoriesError(null);
        }
      })
      .catch((err: unknown) => {
        if (active) {
          setCategoriesError(
            err instanceof Error ? err.message : "Failed to load categories."
          );
          setCategoriesLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [categoriesReload]);

  // Reset form when opening or changing package
  // useEffect(() => {
  //   if (!open) return;

  //   setValues(pkg ? toFormValues(pkg) : emptyValues);
  //   setErrors({});
  //   setSubmitError(null);
  //   setSelectedImage(null);
  //   setImagePreview(pkg?.image ?? "");

  //   if (imageInputRef.current) {
  //     imageInputRef.current.value = "";
  //   }
  // }, [open, pkg?.id, pkg?.image]);

  // Clean up temporary image previews
  useEffect(() => {
    if (!imagePreview.startsWith("blob:")) return;

    return () => {
      URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  function retryCategories() {
    setCategoriesError(null);
    setCategoriesLoading(true);
    setCategoriesReload((key) => key + 1);
  }

  function handleChange(field: keyof FormValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setSubmitError(null);

      if (Object.keys(errors).length > 0) {
        setErrors(validate(next));
      }
    };
  }

  function handleCategoryChange(value: string | null) {
    const next = { ...values, categoryId: value ?? "" };
    setValues(next);
    setSubmitError(null);

    if (Object.keys(errors).length > 0) {
      setErrors(validate(next));
    }
  }

  function handleStatusChange(value: string | null) {
    if (!value) return;

    setValues((current) => ({ ...current, status: value }));
    setSubmitError(null);
  }

  function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setSubmitError("Image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setSubmitError("Only JPG, PNG and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    setSelectedImage(file);
    setImagePreview(URL.createObjectURL(file));
    setSubmitError(null);
  }

  function handleRemoveImage() {
    setSelectedImage(null);
    setImagePreview("");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  function handleDialogChange(nextOpen: boolean) {
  if (nextOpen) {
    setValues(pkg ? toFormValues(pkg) : emptyValues);
    setErrors({});
    setSubmitError(null);
    setSelectedImage(null);
    setImagePreview(pkg?.image ?? "");

    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  onOpenChange(nextOpen);
}

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validate(values);
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      requestAnimationFrame(() => {
        formRef.current
          ?.querySelector<HTMLElement>('[aria-invalid="true"]')
          ?.focus();
      });
      return;
    }

    const payload: PackagePayload & { image?: string } = {
      name: values.name.trim(),
      description: values.description.trim(),
      categoryId: values.categoryId,
      pricePerPerson: Number(values.pricePerPerson.trim()),
      status: values.status === "draft" ? "draft" : "published",
      image: "",
    };

    const minimumGuests = values.minimumGuests.trim();

    if (minimumGuests) {
      payload.minimumGuests = Number(minimumGuests);
    }

    setSubmitting(true);
    setSubmitError(null);

    try {
      // Upload new image to ImageBB if selected
      if (selectedImage) {
        payload.image = await uploadImage(selectedImage);
      } else {
        // Preserve existing image or clear it if removed
        payload.image = imagePreview;
      }

      if (pkg) {
        await updatePackage(pkg.id, payload);
      } else {
        await createPackage(payload);
      }

      onOpenChange(false);

      onSaved(
        `“${values.name.trim()}” was ${pkg ? "updated" : "created"} successfully.`
      );
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to save the package."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const categoryItems = categories.reduce<Record<string, string>>(
    (items, category) => {
      items[category.id] = category.name;
      return items;
    },
    {}
  );

  const categoryIdInvalid = Boolean(errors.categoryId);

  return (
<Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{pkg ? "Edit package" : "New package"}</DialogTitle>
          <DialogDescription>
            {pkg
              ? "Update the details of your catering package."
              : "Create a catering package that customers can book."}
          </DialogDescription>
        </DialogHeader>

        <form
          ref={formRef}
          noValidate
          aria-label={pkg ? "Edit package form" : "New package form"}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="package-name"
              className="text-sm font-medium text-brand-charcoal"
            >
              Package name{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>
            <Input
              id="package-name"
              name="name"
              type="text"
              required
              placeholder="e.g. Garden Feast Buffet"
              value={values.name}
              onChange={handleChange("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "package-name-error" : undefined}
            />
            <FieldError id="package-name-error" message={errors.name} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="package-description"
              className="text-sm font-medium text-brand-charcoal"
            >
              Description{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>
            <Textarea
              id="package-description"
              name="description"
              rows={4}
              required
              placeholder="What this package includes and who it suits"
              value={values.description}
              onChange={handleChange("description")}
              aria-invalid={Boolean(errors.description)}
              aria-describedby={
                errors.description ? "package-description-error" : undefined
              }
            />
            <FieldError
              id="package-description-error"
              message={errors.description}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="package-category"
              className="text-sm font-medium text-brand-charcoal"
            >
              Category{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>

            <Select
              value={values.categoryId || null}
              onValueChange={handleCategoryChange}
              items={categoryItems}
              disabled={categoriesLoading}
            >
              <SelectTrigger
                id="package-category"
                className="w-full"
                aria-invalid={categoryIdInvalid}
                aria-describedby={
                  errors.categoryId ? "package-category-error" : undefined
                }
              >
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>

              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {categoriesLoading && (
              <p className="text-xs text-muted-foreground">
                Loading categories…
              </p>
            )}

            {categoriesError && (
              <p className="text-xs text-destructive">
                {categoriesError}{" "}
                <button
                  type="button"
                  onClick={retryCategories}
                  className="font-medium underline underline-offset-2"
                >
                  Retry
                </button>
              </p>
            )}

            <FieldError
              id="package-category-error"
              message={errors.categoryId}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="package-price"
                className="text-sm font-medium text-brand-charcoal"
              >
                Price per person{" "}
                <span aria-hidden="true" className="text-brand-orange">
                  *
                </span>
              </label>

              <Input
                id="package-price"
                name="pricePerPerson"
                type="number"
                inputMode="decimal"
                min="0.01"
                step="0.01"
                required
                placeholder="0.00"
                value={values.pricePerPerson}
                onChange={handleChange("pricePerPerson")}
                aria-invalid={Boolean(errors.pricePerPerson)}
                aria-describedby={
                  errors.pricePerPerson ? "package-price-error" : undefined
                }
              />

              <FieldError
                id="package-price-error"
                message={errors.pricePerPerson}
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="package-minimum-guests"
                className="text-sm font-medium text-brand-charcoal"
              >
                Minimum guests{" "}
                <span className="text-xs font-normal text-muted-foreground">
                  (optional)
                </span>
              </label>

              <Input
                id="package-minimum-guests"
                name="minimumGuests"
                type="number"
                inputMode="numeric"
                min={1}
                step={1}
                placeholder="e.g. 10"
                value={values.minimumGuests}
                onChange={handleChange("minimumGuests")}
                aria-invalid={Boolean(errors.minimumGuests)}
                aria-describedby={
                  errors.minimumGuests
                    ? "package-minimum-guests-error"
                    : undefined
                }
              />

              <FieldError
                id="package-minimum-guests-error"
                message={errors.minimumGuests}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="package-status"
              className="text-sm font-medium text-brand-charcoal"
            >
              Visibility
            </label>

            <Select
              value={values.status}
              onValueChange={handleStatusChange}
              items={{
                published: "Published",
                draft: "Draft",
              }}
            >
              <SelectTrigger id="package-status" className="w-full">
                <SelectValue placeholder="Select visibility" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
              </SelectContent>
            </Select>

            <p className="text-xs text-muted-foreground">
              Drafts are hidden from the public package list until they are
              published.
            </p>
          </div>

          {/* Package Image Upload */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="package-image"
              className="text-sm font-medium text-brand-charcoal"
            >
              Package Image{" "}
              <span className="text-xs font-normal text-muted-foreground">
                (Optional)
              </span>
            </label>

            <Input
              ref={imageInputRef}
              id="package-image"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleImageChange}
              disabled={submitting}
            />

            <p className="text-xs text-muted-foreground">
              JPG, PNG or WEBP. Maximum file size: 5 MB.
            </p>

            {imagePreview && (
              <div className="relative overflow-hidden rounded-lg border">
                <Image
                  src={imagePreview}
                  alt="Package image preview"
                  width={800}
                  height={400}
                  unoptimized
                  className="h-44 w-full object-cover"
                />

                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="absolute right-2 top-2"
                  onClick={handleRemoveImage}
                  disabled={submitting}
                >
                  Remove image
                </Button>
              </div>
            )}
          </div>

          {submitError && (
            <p
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/5 px-4 py-3 text-sm text-destructive"
            >
              {submitError}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={submitting}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={
                submitting ||
                categoriesLoading ||
                Boolean(categoriesError)
              }
            >
              {submitting
                ? "Saving…"
                : pkg
                  ? "Save changes"
                  : "Create package"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
