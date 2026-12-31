"use client";

import {
  AlertCircle,
  Camera,
  CheckCircle2,
  FileText,
  Loader2,
  Paperclip,
  Trash2,
  UploadCloud,
  User,
  X,
} from "lucide-react";
import {
  type ChangeEvent,
  type DragEvent,
  type KeyboardEvent,
  useRef,
  useState,
} from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "#components/primitives/avatar";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Input } from "#components/fields/input";
import { Typography } from "#components/primitives/typography";

import type {
  UploadAvatarProps,
  UploadCompactProps,
  UploadDropzoneProps,
  UploadFileItem,
  UploadFileListProps,
  UploadInputProps,
} from "./types";
import {
  uploadCompactVariants,
  uploadDropzoneVariants,
} from "./upload-input.variants";

function handleActivateKey(
  e: KeyboardEvent<HTMLDivElement>,
  action?: () => void,
) {
  if ((e.key === "Enter" || e.key === " ") && action) {
    e.preventDefault();
    action();
  }
}

export function UploadInput({
  ref,
  variant = "dropzone",
  prompt = "Drop files here or click to browse",
  hint = "Supports common formats up to 10MB",
  maxSizeMB,
  accept,
  multiple = false,
  disabled = false,
  isError = false,
  isUploading = false,
  onFilesChange,
  files = [],
  onFileRemove,
  avatarShape = "circle",
  avatarSrc,
  fallbackInitials,
  title = "Profile Photo",
  description = "PNG, JPG, or WEBP up to 5MB",
  onRemovePhoto,
  className,
  ...props
}: UploadInputProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const matchesAccept = (file: File): boolean => {
    if (!accept || !accept.trim()) return true;
    const tokens = accept
      .split(",")
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);
    if (tokens.length === 0) return true;
    const fileType = file.type.toLowerCase();
    const fileName = file.name.toLowerCase();
    return tokens.some((token) => {
      if (token.startsWith(".")) {
        return fileName.endsWith(token);
      }
      if (token.endsWith("/*")) {
        const prefix = token.slice(0, -1);
        return fileType.startsWith(prefix);
      }
      return fileType === token;
    });
  };

  const emitFiles = (rawFiles: File[]) => {
    const filtered = rawFiles.filter((file) => {
      if (!matchesAccept(file)) return false;
      if (maxSizeMB !== undefined && file.size > maxSizeMB * 1024 * 1024) {
        return false;
      }
      return true;
    });
    if (filtered.length > 0) {
      onFilesChange?.(filtered);
    }
  };

  const handleBrowseClick = () => {
    if (!disabled && !isUploading) {
      fileInputRef.current?.click();
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      emitFiles(Array.from(e.target.files));
    }
    e.target.value = "";
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!disabled && !isUploading) {
      setIsDragOver(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (
      !disabled &&
      !isUploading &&
      e.dataTransfer.files &&
      e.dataTransfer.files.length > 0
    ) {
      emitFiles(Array.from(e.dataTransfer.files));
    }
  };

  return (
    <div
      ref={ref}
      data-slot="upload-input"
      data-variant={variant}
      className={cn("w-full space-y-3", className)}
      {...props}
    >
      <Input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled || isUploading}
        onChange={handleFileChange}
        aria-label="Choose files to upload"
        className="sr-only"
        tabIndex={-1}
      />

      {variant === "dropzone" && (
        <UploadDropzone
          prompt={prompt}
          hint={hint}
          isDragOver={isDragOver}
          disabled={disabled}
          onBrowseClick={handleBrowseClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          aria-invalid={isError ? "true" : undefined}
        />
      )}

      {variant === "compact" && (
        <UploadCompact
          prompt={prompt}
          hint={hint}
          disabled={disabled}
          onBrowseClick={handleBrowseClick}
          aria-invalid={isError ? "true" : undefined}
        />
      )}

      {variant === "avatar" && (
        <UploadAvatar
          avatarShape={avatarShape}
          avatarSrc={avatarSrc}
          fallbackInitials={fallbackInitials}
          isUploading={isUploading}
          disabled={disabled}
          onBrowseClick={handleBrowseClick}
        />
      )}

      {variant === "profile" && (
        <div className="border-line bg-card text-card-foreground flex flex-col items-center gap-6 rounded-2xl border p-5 sm:flex-row">
          <UploadAvatar
            avatarShape={avatarShape}
            avatarSrc={avatarSrc}
            fallbackInitials={fallbackInitials}
            isUploading={isUploading}
            disabled={disabled}
            onBrowseClick={handleBrowseClick}
          />
          <div className="flex flex-1 flex-col items-center gap-1 text-center sm:items-start sm:text-left">
            <Typography<"span">
              as="span"
              className="text-card-foreground font-sans text-sm font-semibold"
            >
              {title}
            </Typography>
            <Typography<"span">
              as="span"
              className="text-card-foreground-muted font-sans text-xs"
            >
              {description}
            </Typography>
            <div className="mt-2 flex items-center gap-2.5">
              <Button
                type="button"
                size="sm"
                variant="primary"
                onClick={handleBrowseClick}
                disabled={disabled || isUploading}
              >
                {avatarSrc ? "Change Photo" : "Upload Photo"}
              </Button>
              {avatarSrc && onRemovePhoto && (
                <Button
                  type="button"
                  size="sm"
                  variant="ghost"
                  onClick={onRemovePhoto}
                  disabled={disabled || isUploading}
                  className="text-destructive-ink hover:bg-destructive-subtle"
                >
                  <Trash2 aria-hidden="true" className="mr-1 size-3.5" />
                  Remove
                </Button>
              )}
            </div>
          </div>
        </div>
      )}

      {variant === "card-list" && files.length > 0 && (
        <UploadFileList files={files} onRemove={onFileRemove} />
      )}
    </div>
  );
}

export function UploadDropzone({
  prompt,
  hint,
  isDragOver = false,
  disabled = false,
  onBrowseClick,
  className,
  onKeyDown,
  ...props
}: UploadDropzoneProps) {
  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled ? "true" : undefined}
      data-slot="upload-dropzone"
      data-drag={!disabled && isDragOver ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      onClick={disabled ? undefined : onBrowseClick}
      onKeyDown={(e) => {
        if (disabled) return;
        onKeyDown?.(e);
        handleActivateKey(e, onBrowseClick);
      }}
      className={cn(uploadDropzoneVariants({ disabled }), className)}
      {...props}
    >
      <div
        className={cn(
          "mb-3 flex size-10 items-center justify-center rounded-full transition-colors",
          disabled
            ? "bg-card text-card-foreground-muted"
            : "bg-section text-section-foreground-muted",
        )}
      >
        <UploadCloud aria-hidden="true" className="size-5" />
      </div>
      <div
        className={cn(
          "font-sans text-sm font-medium select-none",
          disabled ? "text-foreground-faint" : "text-card-foreground",
        )}
      >
        {prompt}
      </div>
      {hint && (
        <div
          className={cn(
            "mt-1 font-sans text-xs select-none",
            disabled ? "text-foreground-faint" : "text-card-foreground-muted",
          )}
        >
          {hint}
        </div>
      )}
    </div>
  );
}

export function UploadCompact({
  prompt,
  hint,
  disabled = false,
  onBrowseClick,
  className,
  ...props
}: UploadCompactProps) {
  return (
    <div className={cn("flex items-center gap-3", className)} {...props}>
      <Button
        variant="unstyled"
        size="unstyled"
        type="button"
        disabled={disabled}
        onClick={disabled ? undefined : onBrowseClick}
        className={uploadCompactVariants({ disabled })}
      >
        <Paperclip aria-hidden="true" className="size-4 text-current" />
        <Typography<"span"> as="span">{prompt || "Attach files"}</Typography>
      </Button>
      {hint && (
        <Typography<"span">
          as="span"
          className={cn(
            "font-sans text-xs select-none",
            disabled ? "text-foreground-faint" : "text-foreground-subtle",
          )}
        >
          {hint}
        </Typography>
      )}
    </div>
  );
}

export function UploadAvatar({
  avatarShape = "circle",
  avatarSrc,
  fallbackInitials,
  isUploading = false,
  disabled = false,
  onBrowseClick,
  className,
  onKeyDown,
  ...props
}: UploadAvatarProps) {
  const shapeClass =
    avatarShape === "circle"
      ? "rounded-full"
      : avatarShape === "rounded"
        ? "rounded-2xl"
        : "rounded-none";

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled ? "true" : undefined}
      aria-label={avatarSrc ? "Change avatar photo" : "Upload avatar photo"}
      data-slot="upload-avatar"
      data-disabled={disabled ? "true" : undefined}
      onClick={disabled ? undefined : onBrowseClick}
      onKeyDown={(e) => {
        if (disabled) return;
        onKeyDown?.(e);
        handleActivateKey(e, onBrowseClick);
      }}
      className={cn(
        "group/avatar relative flex size-24 shrink-0 items-center justify-center overflow-hidden border-2 transition-all duration-200",
        "focus-visible:outline-halo focus-visible:outline-2 focus-visible:outline-offset-2",
        disabled
          ? "border-line bg-inset text-foreground-faint hover:border-foreground-faint hover:bg-card-inset cursor-not-allowed opacity-70"
          : "border-line bg-section text-section-foreground hover:border-primary cursor-pointer border-dashed hover:border-solid",
        shapeClass,
        className,
      )}
      {...props}
    >
      <Avatar
        shape={avatarShape === "circle" ? "circle" : "square"}
        className="size-full rounded-none border-0 bg-transparent"
      >
        {avatarSrc ? (
          <AvatarImage src={avatarSrc} alt="Avatar Preview" />
        ) : null}
        <AvatarFallback
          className={cn(
            "bg-transparent transition-opacity duration-200 select-none",
            !disabled && "group-hover/avatar:opacity-0",
            disabled
              ? "text-foreground-faint"
              : "text-section-foreground-muted font-mono text-xl font-semibold",
          )}
        >
          {fallbackInitials ? (
            fallbackInitials
          ) : (
            <User aria-hidden="true" className="size-9" strokeWidth={1.5} />
          )}
        </AvatarFallback>
      </Avatar>

      {!disabled && (
        <div
          className={cn(
            "z-raised absolute inset-0 flex flex-col items-center justify-center gap-1 transition-all duration-200 ease-out",
            "bg-primary-subtle text-primary-ink",
            shapeClass,
            isUploading
              ? "opacity-100"
              : "opacity-0 group-hover/avatar:opacity-100",
          )}
        >
          {isUploading ? (
            <Loader2
              aria-hidden="true"
              className="text-primary-ink size-6 animate-spin"
            />
          ) : (
            <>
              <div className="bg-primary text-primary-foreground flex size-8 scale-90 items-center justify-center rounded-full transition-transform duration-200 ease-out group-hover/avatar:scale-100">
                <Camera aria-hidden="true" className="size-4" />
              </div>
              <Typography<"span">
                as="span"
                variant="unstyled"
                className="text-primary-ink font-sans text-xs font-medium tracking-wide"
              >
                {avatarSrc ? "Change" : "Upload"}
              </Typography>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function UploadFileList({
  files,
  onRemove,
  className,
  ...props
}: UploadFileListProps) {
  return (
    <div
      data-slot="upload-file-list"
      className={cn("space-y-2", className)}
      {...props}
    >
      {files.map((file) => (
        <UploadFileCard
          key={file.id}
          file={file}
          onRemove={() => onRemove?.(file.id)}
        />
      ))}
    </div>
  );
}

export function UploadFileCard({
  file,
  onRemove,
}: {
  file: UploadFileItem;
  onRemove?: (() => void) | undefined;
}) {
  const isCompleted = file.status === "completed" || file.progress === 100;
  const isError = file.status === "error";
  const hasProgress = file.progress !== undefined && !isCompleted && !isError;

  return (
    <div
      data-slot="upload-file-card"
      className={cn(
        "border-line bg-card text-card-foreground hover:bg-section flex flex-col gap-2 rounded-xl border p-3.5 transition-all duration-150",
        isError &&
          "border-destructive bg-destructive-subtle text-destructive-ink",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="bg-section text-section-foreground-muted flex size-9 shrink-0 items-center justify-center rounded-lg">
            <FileText aria-hidden="true" className="size-4" />
          </div>
          <div className="min-w-0">
            <div className="text-card-foreground truncate font-sans text-xs font-medium">
              {file.name}
            </div>
            <div className="mt-0.5 flex items-center gap-2">
              {file.size && (
                <Typography<"span">
                  as="span"
                  className="text-card-foreground-muted font-mono text-xs"
                >
                  {file.size}
                </Typography>
              )}
              {hasProgress && (
                <Typography<"span">
                  as="span"
                  className="text-primary-ink font-mono text-xs font-medium"
                >
                  {file.progress}%
                </Typography>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isCompleted && (
            <CheckCircle2
              aria-hidden="true"
              className="text-success-ink size-4 shrink-0"
            />
          )}
          {isError && (
            <AlertCircle
              aria-hidden="true"
              className="text-destructive-ink size-4 shrink-0"
            />
          )}
          {onRemove && (
            <Button
              variant="unstyled"
              size="unstyled"
              type="button"
              aria-label={`Remove ${file.name}`}
              onClick={onRemove}
              className="text-card-foreground-muted hover:bg-highlight hover:text-card-foreground flex size-6 cursor-pointer items-center justify-center rounded-xs transition-colors"
            >
              <X aria-hidden="true" className="size-3.5" />
            </Button>
          )}
        </div>
      </div>

      {hasProgress && (
        <div
          data-slot="upload-progress-bar"
          className="bg-inset h-1.5 w-full overflow-hidden rounded-full"
        >
          <div
            className="bg-primary h-full rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${Math.min(100, Math.max(0, file.progress ?? 0))}%`,
            }}
          />
        </div>
      )}

      {isError && file.errorMessage && (
        <Typography<"span">
          as="span"
          className="text-destructive-ink font-sans text-xs font-medium"
        >
          {file.errorMessage}
        </Typography>
      )}
    </div>
  );
}
