import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function ConfirmModal({
  isOpen,
  message,
  onCancel,
  onConfirm,
  isConfirming = false,
  confirmLabel = 'Eliminar',
  cancelLabel = 'Cancelar',
}) {
  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) {
          onCancel?.();
        }
      }}
    >
      <DialogContent showCloseButton={false} className="max-w-md rounded-xl p-6">
        <DialogHeader>
          <DialogTitle className="text-gray-800">Confirmar eliminación</DialogTitle>
          <DialogDescription className="text-gray-600">
            {message || '¿Estás seguro de que quieres eliminar esto?'}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="gap-2 sm:justify-end">
          <Button type="button" variant="outline" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            disabled={isConfirming}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isConfirming ? 'Eliminando...' : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
