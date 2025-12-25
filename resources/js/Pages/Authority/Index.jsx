import { Link, router, usePage } from "@inertiajs/react";
import PrimaryButton from "@/Components/PrimaryButton";
import { Card, CardContent } from "@/Components/ui/card";
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Button } from "@/Components/ui/button";
import {
    Table, TableBody, TableCell, TableHead,
    TableHeader, TableRow
} from '@/components/ui/table';
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircleIcon, PlusIcon, XCircleIcon } from "lucide-react";
import { useState } from "react";
import Modal from "@/Components/Modal";
import Pagination from "@/Components/Pagination";
import Search from "@/Components/Search";
import TokenModal from "@/Components/TokenModal";

export default function Index({ auth, search, authorities }) {
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [showTokenModal, setShowTokenModal] = useState(false);
    const [token, setToken] = useState(null);
    const page = usePage();
    const handleSearch = (term) => {
        router.get(`/otoritas?search=${term}`);
    }
    const handleDelete = (id) => {
        setConfirmDeleteId(id);
        setShowTokenModal(true);
    };
    const deleteAuthority = () => {
        router.delete(`/otoritas/${confirmDeleteId}`, {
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
            header={"Otoritas"}
        >
            <Head title="Otoritas" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setToken('');
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setToken(token)}
                    token={token}
                    onSubmit={deleteAuthority}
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
                    <Link href="/otoritas/create">
                        <PrimaryButton>
                            <div className="flex gap-2 items-center p-0">
                                <PlusIcon />
                                Tambah Otoritas
                            </div>
                        </PrimaryButton>
                    </Link>
                    <Search
                        onSearch={(term) => {
                            handleSearch(term);
                        }}
                        value={search}
                        placeholder={"Cari Otoritas"} />
                </div>
                {confirmDelete && (
                    <Modal show={confirmDelete !== null} maxWidth="md" onClose={() => setConfirmDelete(null)}>
                        <div className="p-4 flex flex-col gap-2">
                            <h2 className="text-lg font-bold">Konfirmasi Penghapusan</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                {`Apakah Anda yakin ingin menghapus otoritas ${confirmDelete.name}?`}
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
                <Card>
                    <CardContent className="p-6">
                        <Table>
                            <TableHeader >
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>TTD</TableHead>
                                    <TableHead>Nama</TableHead>
                                    <TableHead>Posisi</TableHead>
                                    <TableHead>Jenis Nomor</TableHead>
                                    <TableHead>Nomor</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {authorities.data.map((t, i) => (
                                    <TableRow key={t.id}>
                                        <TableCell className="">{authorities.from + i}</TableCell>
                                        <TableCell className="">
                                            {t.signature_image_path && (
                                                <img
                                                    src={`/storage/${t.signature_image_path}`}
                                                    alt={t.name}
                                                    className="w-24 h-12 object-cover rounded-sm"
                                                />
                                            )}
                                        </TableCell>
                                        <TableCell className="">{t.name}</TableCell>
                                        <TableCell className="">{t.position}</TableCell>
                                        <TableCell className="">{t.number_id_type}</TableCell>
                                        <TableCell className="">{t.number_id}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Link href={`/otoritas/${t.id}/edit`}>
                                                    <Button variant="outline">Edit</Button>
                                                </Link>

                                                <Button
                                                    variant="destructive"
                                                    onClick={() => {
                                                        setConfirmDelete(t);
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
                        {authorities.last_page !== 1 && (
                            <Pagination current_page={authorities.current_page} last_page={authorities.last_page} />
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
