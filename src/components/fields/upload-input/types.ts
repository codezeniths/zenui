import type * as React from "react";

export type UploadVariant =
  "dropzone" | "compact" | "avatar" | "profile" | "card-list";
export type UploadAvatarShape = "circle" | "square" | "rounded";

export interface UploadFileItem {
  id: string;
  name: string;
  size?: string | undefined;
  progress?: number | undefined;
  previewUrl?: string | undefined;
  file?: File | undefined;
  status?: "uploading" | "completed" | "error" | undefined;
  errorMessage?: string | undefined;
}

export interface UploadInputProps extends Omit<
  React.ComponentProps<"div">,
  "onChange"
> {
  variant?: UploadVariant | undefined;
  prompt?: React.ReactNode | undefined;
  hint?: React.ReactNode | undefined;
  maxSizeMB?: number | undefined;
  accept?: string | undefined;
  multiple?: boolean | undefined;
  disabled?: boolean | undefined;
  isError?: boolean | undefined;
  isUploading?: boolean | undefined;
  onFilesChange?: ((files: File[]) => void) | undefined;
  files?: UploadFileItem[] | undefined;
  onFileRemove?: ((fileId: string) => void) | undefined;
  avatarShape?: UploadAvatarShape | undefined;
  avatarSrc?: string | undefined;
  fallbackInitials?: string | undefined;
  title?: string | undefined;
  description?: string | undefined;
  onRemovePhoto?: (() => void) | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface UploadDropzoneProps extends React.ComponentProps<"div"> {
  prompt?: React.ReactNode | undefined;
  hint?: React.ReactNode | undefined;
  isDragOver?: boolean | undefined;
  disabled?: boolean | undefined;
  onBrowseClick?: (() => void) | undefined;
}

export interface UploadCompactProps extends React.ComponentProps<"div"> {
  prompt?: React.ReactNode | undefined;
  hint?: React.ReactNode | undefined;
  disabled?: boolean | undefined;
  onBrowseClick?: (() => void) | undefined;
}

export interface UploadAvatarProps extends React.ComponentProps<"div"> {
  avatarShape?: UploadAvatarShape | undefined;
  avatarSrc?: string | undefined;
  fallbackInitials?: string | undefined;
  isUploading?: boolean | undefined;
  disabled?: boolean | undefined;
  onBrowseClick?: (() => void) | undefined;
}

export interface UploadFileListProps extends React.ComponentProps<"div"> {
  files: UploadFileItem[];
  onRemove?: ((fileId: string) => void) | undefined;
}
