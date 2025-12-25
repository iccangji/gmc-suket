import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertTitle } from "./ui/alert";
import TextInput from "./TextInput";
import { Button } from "./ui/button";
import PrimaryButton from "./PrimaryButton";
import { useState } from "react";
import Modal from "./Modal";

export default function TokenModal({
    show, onClose, onSubmit, onChange, token, alert, processing = false,
}) {
    const submit = (e) => {
        e.preventDefault();
        onSubmit(token);
    }
    return (
        <Modal show={show} maxWidth="md" onClose={onClose}>
            <div className="p-4 flex flex-col gap-2">
                <h3 className="font-semibold mb-2">Masukkan Token</h3>
                {alert && (
                    <Alert variant="destructive" className="mb-2">
                        <AlertTitle className="flex gap-2 items-center">
                            <AlertCircleIcon className='w-6 h-6' />
                            Masukkan ulang token.
                        </AlertTitle>
                    </Alert>
                )}
                <form onSubmit={submit}>
                    <TextInput value={token} onChange={(e) => onChange(e.target.value)} className="w-full mb-2" />
                    <div className="flex justify-end gap-2 mt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}>
                            Batal
                        </Button>
                        <PrimaryButton
                            disabled={!token || processing}
                            type="submit"
                        >
                            OK
                        </PrimaryButton>
                    </div>
                </form>
            </div>
        </Modal>
    )
}