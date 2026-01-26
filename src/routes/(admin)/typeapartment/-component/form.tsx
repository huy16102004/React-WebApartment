import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface TypeApartment {
  id: string;
  name: string;
  description: string;
}

interface ApartmentTypeFormData {
  name: string;
  description: string;
}

interface ApartmentTypeFormDialogProps {
  open: boolean;
  mode: "add" | "edit" | null;
  apartmentType?: TypeApartment | null;
  onClose: () => void;
  onSubmit: (data: ApartmentTypeFormData) => void;
}

// Zod schema for validation
const apartmentTypeFormSchema = z.object({
  name: z.string().trim().min(1, "Tên loại căn hộ là bắt buộc"),
  description: z.string(),
});

export function ApartmentTypeFormDialog({
  open,
  mode,
  apartmentType,
  onClose,
  onSubmit,
}: ApartmentTypeFormDialogProps) {
  const form = useForm({
    defaultValues: {
      name: apartmentType?.name || "",
      description: apartmentType?.description || "",
    } as ApartmentTypeFormData,
    validators: {
      onSubmit: apartmentTypeFormSchema,
    },
    onSubmit: ({ value }) => {
      onSubmit(value);
      onClose();
    },
  });

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        if (!isOpen) {
          onClose();
        }
      }}
    >
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Thêm mới loại căn hộ" : "Chỉnh sửa loại căn hộ"}
          </DialogTitle>
          <DialogDescription>
            {mode === "add"
              ? "Nhập thông tin loại căn hộ mới. Nhấn lưu để hoàn tất."
              : "Cập nhật thông tin loại căn hộ. Nhấn lưu để hoàn tất."}
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <div className="grid gap-4 py-4">
            {/* Apartment Type Name */}
            <form.Field name="name">
              {(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <div className="space-y-2">
                    <Label htmlFor={field.name}>
                      Tên loại căn hộ <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="Nhập tên loại căn hộ"
                      className={isInvalid ? "border-destructive" : ""}
                    />
                    {isInvalid && (
                      <p className="text-sm text-destructive">
                        {field.state.meta.errors.join(", ")}
                      </p>
                    )}
                  </div>
                );
              }}
            </form.Field>

            {/* Description */}
            <form.Field name="description">
              {(field) => (
                <div className="space-y-2">
                  <Label htmlFor={field.name}>Mô tả</Label>
                  <Textarea
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="Nhập mô tả loại căn hộ..."
                    rows={4}
                  />
                </div>
              )}
            </form.Field>
          </div>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={onClose}>
              Hủy
            </Button>
            <Button type="submit">
              Lưu
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
