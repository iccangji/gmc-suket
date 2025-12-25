import { Link, router, usePage } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import {
    Table, TableBody, TableCell, TableHead,
    TableHeader, TableRow
} from '@/components/ui/table';
import { Card, CardHeader, CardContent } from "@/Components/ui/card";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import PrimaryButton from "@/Components/PrimaryButton";
import { CheckCircleIcon, PlusIcon, XCircleIcon } from "lucide-react";
import { useState } from "react";
import Modal from "@/Components/Modal";
import Pagination from "@/Components/Pagination";
import Search from "@/Components/Search";
import TokenModal from "@/Components/TokenModal";

export default function Index({ auth, search, groups }) {
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [showTokenModal, setShowTokenModal] = useState(false);
    const [token, setToken] = useState(null);
    const page = usePage();

    const handleSearch = (term) => {
        router.get(`/menu-pilihan?search=${term}`);
    }
    const handleDelete = (id) => {
        setConfirmDeleteId(id);
        setShowTokenModal(true);
    };
    const deleteChoice = () => {
        router.delete(`/menu-pilihan/${confirmDeleteId}`, {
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
            header={"Menu Pilihan"}
        >
            <Head title="Menu Pilihan" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setToken('');
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setToken(token)}
                    token={token}
                    onSubmit={deleteChoice}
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
                    <Link href="/menu-pilihan/create">
                        <PrimaryButton>
                            <div className="flex gap-2 items-center p-0">
                                <PlusIcon />
                                Tambah Menu Pilihan
                            </div>
                        </PrimaryButton>
                    </Link>
                    <Search
                        onSearch={(term) => {
                            handleSearch(term);
                        }}
                        value={search}
                        placeholder={"Cari Menu Pilihan"} />
                </div>
                {confirmDelete && (
                    <Modal show={confirmDelete !== null} maxWidth="md" onClose={() => setConfirmDelete(null)}>
                        <div className="p-4 flex flex-col gap-2">
                            <h2 className="text-lg font-bold">Konfirmasi Penghapusan</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                {`Yakin ingin menghapus menu pilihan "${confirmDelete.label}"? Tindakan ini tidak dapat dibatalkan.`}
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
                                        setConfirmDelete(null)
                                    }}
                                >
                                    Hapus
                                </Button>
                            </div>
                        </div>
                    </Modal>
                )}
                <Card>
                    <CardContent className="p-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Label</TableHead>
                                    <TableHead>Key</TableHead>
                                    <TableHead>Pilihan</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {groups.data.map((g, i) => (
                                    <TableRow key={g.id}>
                                        <TableCell>{groups.from + i}</TableCell>
                                        <TableCell>{g.label}</TableCell>
                                        <TableCell>{g.key}</TableCell>
                                        <TableCell>
                                            {g.options.map((i) => i.value).join(", ")}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Link href={route("choices.edit", g.id)}>
                                                    <Button variant="outline" size="sm">Edit</Button>
                                                </Link>
                                                <Button
                                                    variant="destructive"
                                                    size="sm"
                                                    onClick={() => setConfirmDelete(g)}
                                                >
                                                    Hapus
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        {groups.last_page !== 1 && (
                            <Pagination current_page={groups.current_page} last_page={groups.last_page} />
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
