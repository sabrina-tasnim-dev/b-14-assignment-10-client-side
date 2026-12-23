"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Image from "next/image";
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
import { Textarea } from "@/components/ui/textarea";
import { FieldError } from "@/components/forms/FieldError";
import {
  createCategory,
  updateCategory,
  type CategoryPayload,
} from "@/lib/api/categories";
import { uploadImage } from "@/lib/api/upload";
import type { Category } from "@/types";

type FormValues = {
  name: string;
  slug: string;
  description: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

type CategoryFormDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: Category | null;
  onSaved: (message: string) => void;
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const emptyValues: FormValues = {
  name: "",
  slug: "",
  description: "",
};

function toFormValues(category: Category): FormValues {
  return {
    name: category.name,
    slug: category.slug ?? "",
    description: category.description ?? "",
  };
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const slug = values.slug.trim();

  if (!values.name.trim()) {
    errors.name = "Please enter a category name.";
  }

  if (slug && !SLUG_PATTERN.test(slug)) {
    errors.slug =
      "Use only lowercase letters, numbers and hyphens (e.g. wedding-planner).";
  }

  return errors;
}

function buildPayload(values: FormValues, isEdit: boolean): CategoryPayload {
  const payload: CategoryPayload = { name: values.name.trim() };
  const slug = values.slug.trim();
  const description = values.description.trim();

  if (slug || isEdit) payload.slug = slug;
  if (description || isEdit) payload.description = description;

  return payload;
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  category,
  onSaved,
}: CategoryFormDialogProps) {
  const formRef = useRef<HTMLFormElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [values, setValues] = useState<FormValues>(() =>
    category ? toFormValues(category) : emptyValues
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState(category?.image ?? "");

  // Clean up temporary image previews
  useEffect(() => {
    if (!imagePreview.startsWith("blob:")) return;

    return () => {
      URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  function handleChange(field: keyof FormValues) {
    return (
      event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
      const next = { ...values, [field]: event.target.value };
      setValues(next);
      setSubmitError(null);
      if (Object.keys(errors).length > 0) {
        setErrors(validate(next));
      }
    };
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

    setSubmitting(true);
    setSubmitError(null);

    try {
      const payload = buildPayload(values, Boolean(category));

      if (selectedImage) {
        payload.image = await uploadImage(selectedImage);
      } else {
        payload.image = imagePreview;
      }

      const message = category
        ? await updateCategory(category.id, payload)
        : await createCategory(payload);

      onOpenChange(false);
      onSaved(message);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Failed to save the category."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {category ? "Edit category" : "New category"}
          </DialogTitle>
          <DialogDescription>
            {category
              ? "Update how this category is labeled and described."
              : "Add a category that groups similar catering packages."}
          </DialogDescription>
        </DialogHeader>

        <form
          ref={formRef}
          noValidate
          aria-label={category ? "Edit category form" : "New category form"}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="category-name"
              className="text-sm font-medium text-brand-charcoal"
            >
              Name{" "}
              <span aria-hidden="true" className="text-brand-orange">
                *
              </span>
            </label>
            <Input
              id="category-name"
              name="name"
              type="text"
              required
              placeholder="e.g. Wedding Catering"
              value={values.name}
              onChange={handleChange("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "category-name-error" : undefined}
            />
            <FieldError id="category-name-error" message={errors.name} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="category-slug"
              className="text-sm font-medium text-brand-charcoal"
            >
              Slug{" "}
              <span className="text-xs font-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <Input
              id="category-slug"
              name="slug"
              type="text"
              placeholder="e.g. wedding-catering"
              value={values.slug}
              onChange={handleChange("slug")}
              aria-invalid={Boolean(errors.slug)}
              aria-describedby={errors.slug ? "category-slug-error" : undefined}
            />
            <FieldError id="category-slug-error" message={errors.slug} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="category-description"
              className="text-sm font-medium text-brand-charcoal"
            >
              Description{" "}
              <span className="text-xs font-normal text-muted-foreground">
                (optional)
              </span>
            </label>
            <Textarea
              id="category-description"
              name="description"
              rows={3}
              placeholder="What kind of packages belong to this category"
              value={values.description}
              onChange={handleChange("description")}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              htmlFor="category-image"
              className="text-sm font-medium text-brand-charcoal"
            >
              Category Image{" "}
              <span className="text-xs font-normal text-muted-foreground">
                (optional)
              </span>
            </label>

            <Input
              ref={imageInputRef}
              id="category-image"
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
                  alt="Category image preview"
                  width={640}
                  height={320}
                  unoptimized
                  className="h-40 w-full object-cover"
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
            <Button type="submit" disabled={submitting}>
              {submitting
                ? "Saving…"
                : category
                  ? "Save changes"
                  : "Create category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
