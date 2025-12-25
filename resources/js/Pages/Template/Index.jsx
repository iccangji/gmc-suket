import { Link, router, usePage } from "@inertiajs/react";
import PrimaryButton from "@/Components/PrimaryButton";
import { Card, CardHeader, CardContent } from "@/Components/ui/card";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Button } from "@/Components/ui/button";
import {
    Table, TableBody, TableCell, TableHead,
    TableHeader, TableRow
} from '@/components/ui/table';
import { CheckCircleIcon, PlusIcon, XCircleIcon } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { useEffect, useState } from "react";
import Modal from "@/Components/Modal";
import Pagination from "@/Components/Pagination";
import { set } from "date-fns";
import InputLabel from "@/Components/InputLabel";
import TextInput from "@/Components/TextInput";
import Search from "@/Components/Search";
import TokenModal from "@/Components/TokenModal";

export default function Index({ auth, search, templates }) {
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [duplicateModal, setDuplicateModal] = useState(null);
    const [templateToDuplicate, setTemplateToDuplicate] = useState({
        id: "",
        newName: "",
    });
    const [showTokenModal, setShowTokenModal] = useState(false);
    const [token, setToken] = useState(null);
    const [tokenAction, setTokenAction] = useState("");
    const page = usePage();

    const handleSearch = (term) => {
        router.get(`/template?search=${term}`);
    }
    const handleDelete = (id) => {
        setTokenAction("DELETE");
        setConfirmDeleteId(id);
        setShowTokenModal(true);
    };
    const handleDuplicate = () => {
        setTokenAction("DUPLICATE");
        setTemplateToDuplicate({
            id: duplicateModal.id,
            newName: duplicateModal.newName
        });
        setDuplicateModal(null);
        setShowTokenModal(true);
    }
    const duplicateTemplate = () => {
        router.post(
            `/template/${templateToDuplicate.id}/duplicate`, {
            data: {
                token,
                name: templateToDuplicate.newName,
            },
        });
        setShowTokenModal(false);
        setToken(null);
        setTemplateToDuplicate(null);
    }
    const deleteTemplate = () => {
        router.delete(`/template/${confirmDeleteId}`, {
            data: {
                token
            },
            onSuccess: () => {
                setShowTokenModal(false);
                setToken(null);
                setConfirmDeleteId(null);
            }
        });
    };
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Template"}
        >
            <Head title="Template" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setToken('');
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setToken(token)}
                    token={token}
                    onSubmit={tokenAction === "DELETE" ? deleteTemplate : tokenAction === "DUPLICATE" ? duplicateTemplate : null}
                    alert={page.props.errors.token ? true : false}
                />
            )}
            <div className="max-w-7xl mx-auto">
                {auth.flash.success && (
                    <div className="p-3 bg-green-200 text-green-900 rounded-lg mb-4 flex items-center">
                        <CheckCircleIcon className="mr-2" />
                        {auth.flash.success}
                    </div>
                )}
                {auth.flash.error && (
                    <div className="p-3 bg-red-200 text-red-900 rounded-lg mb-4 flex items-center">
                        <XCircleIcon className="mr-2" />
                        {auth.flash.error}
                    </div>
                )}
                <div className="flex flex-col md:flex-row justify-between md:items-center mb-4 gap-2">
                    <Link href="/template/create">
                        <PrimaryButton>
                            <div className="flex gap-2 items-center p-0">
                                <PlusIcon />
                                Tambah Template
                            </div>
                        </PrimaryButton>
                    </Link>
                    <Search
                        onSearch={(term) => {
                            handleSearch(term);
                        }}
                        value={search}
                        placeholder={"Cari Template"} />
                </div>
                {confirmDelete && (
                    <Modal show={confirmDelete !== null} maxWidth="md" onClose={() => setConfirmDelete(null)}>
                        <div className="p-4 flex flex-col gap-2">
                            <h2 className="text-lg font-bold">Konfirmasi Penghapusan</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                {`Template ini digunakan oleh ${confirmDelete.usageCount} suket. Menghapus template ini akan menghapus suket yang terkait.`}
                            </p>

                            <div className="flex justify-end mt-4 gap-2">
                                <Button
                                    variant="outline"
                                    onClick={() => setConfirmDelete(null)}
                                >
                                    Batal
                                </Button>

                                <Button
                                    variant="destructive"
                                    onClick={() => {
                                        handleDelete(confirmDelete.id);
                                        setConfirmDelete(null);
                                    }}
                                >
                                    Hapus
                                </Button>
                            </div>
                        </div>
                    </Modal>
                )}
                {duplicateModal && (
                    <Modal show={duplicateModal !== null} maxWidth="md" onClose={() => setDuplicateModal(null)}>
                        <div className="px-4 py-8 flex flex-col gap-2">
                            <h2 className="text-lg font-bold">Duplikat Template</h2>

                            <form onSubmit={handleDuplicate}>
                                <InputLabel htmlFor="name" value="Nama Template Baru" />
                                <TextInput
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={duplicateModal.newName}
                                    className="mt-1 block w-full"
                                    onChange={(e) => setDuplicateModal({ ...duplicateModal, newName: e.target.value })}
                                    required
                                />
                                <PrimaryButton
                                    type="submit"
                                    className="mt-4"
                                    disabled={duplicateModal.newName.length == 0 || duplicateModal.newName == duplicateModal.name}
                                >Duplikat</PrimaryButton>
                            </form>
                        </div>
                    </Modal>
                )}
                <Card>
                    <CardContent className="p-6">
                        <Table>
                            <TableHeader >
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Nama Template</TableHead>
                                    <TableHead>Waktu</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {templates.data.map((t, i) => (
                                    <TableRow key={t.id}>
                                        <TableCell className="">{templates.from + i}</TableCell>
                                        <TableCell className="">{t.name}</TableCell>
                                        <TableCell>{formatDate(t.updated_at)}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Button
                                                    variant="outline"
                                                    onClick={() => setDuplicateModal({
                                                        id: t.id,
                                                        name: t.name,
                                                        newName: t.name
                                                    })}
                                                >Duplikat</Button>

                                                <Link href={`/template/${t.id}/edit`}>
                                                    <Button variant="outline">Edit</Button>
                                                </Link>

                                                <Button
                                                    variant="destructive"
                                                    onClick={() => {
                                                        setConfirmDelete({ id: t.id, usageCount: t.usage_count });
                                                    }}
                                                >
                                                    Hapus
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        {templates.last_page !== 1 && (
                            <Pagination current_page={templates.current_page} last_page={templates.last_page} />
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
