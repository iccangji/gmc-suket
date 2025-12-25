import { Link, router, usePage } from '@inertiajs/react';
import { Card, CardContent } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import PrimaryButton from '@/Components/PrimaryButton';
import {
    Table, TableBody, TableCell, TableHead,
    TableHeader, TableRow
} from '@/components/ui/table';
import { CheckCircleIcon, PlusIcon, QrCodeIcon, XCircleIcon } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { Button } from '@/Components/ui/button';
import Pagination from '@/Components/Pagination';
import { useEffect, useState } from 'react';
import Modal from '@/Components/Modal';
import { Spinner } from '@/Components/ui/spinner';
import Search from '@/Components/Search';
import QRScanner from '@/Components/QRScanner';
import TokenModal from '@/Components/TokenModal';
import { set } from 'date-fns';

export default function Index({ auth, search, items }) {
    const [isPrintLoading, setIsPrintLoading] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [useQRScanner, setUseQRScanner] = useState(false);
    const [showTokenModal, setShowTokenModal] = useState(false);
    const [token, setToken] = useState(null);
    const page = usePage();

    const handleSearch = (term) => {
        router.get(`/suket?search=${term}`)
    }
    const handleDelete = (id) => {
        setConfirmDeleteId(id);
        setShowTokenModal(true);
    };

    const deleteSuket = (token) => {
        router.delete(`/suket/${confirmDeleteId}`, {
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
    const handlePrintSuket = (id) => {
        setIsPrintLoading(true);
        router.get(`/suket/${id}`,
            {
                onFinish: () => {
                    setIsPrintLoading(auth.flash.error ? false : true);
                }
            }
        );
    }
    useEffect(() => {
        setIsPrintLoading(false);
    }, []);


    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Suket"}
        >
            <Head title="Suket" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setToken('');
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setToken(token)}
                    token={token}
                    onSubmit={deleteSuket}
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
                <div className="flex flex-col md:flex-row w-full gap-2 justify-between mb-4">
                    <Link href="/suket/create">
                        <PrimaryButton>
                            <div className="flex gap-2 items-center p-0">
                                <PlusIcon />
                                Tambah Suket
                            </div>
                        </PrimaryButton>
                    </Link>
                    <div className="flex gap-2 w-full md:w-1/2 md:items-center md:justify-end">
                        <Button onClick={(e) => {
                            e.preventDefault()
                            setUseQRScanner(true)
                        }}
                            className="h-10 w-32 flex gap-2"
                            variant="outline"
                        >
                            <QrCodeIcon className='h-4 w-4' />
                            Scan QR
                        </Button>
                        <Search
                            onSearch={(term) => {
                                handleSearch(term);
                            }}
                            value={search}
                            placeholder={'Masukkan Nomor QR'}
                            className='w-full md:w-1/2 md:mr-4'
                        />
                    </div>
                </div>
                {/* MODAL */}
                {isPrintLoading && (
                    <Modal show={isPrintLoading} maxWidth="md">
                        <div className="p-10 flex flex-col gap-2 items-center">
                            <Spinner className="w-16 h-16 text-blue-500" />
                            <div className="text-center">Mencetak suket...</div>
                        </div>
                    </Modal>
                )}
                {confirmDelete && (
                    <Modal show={confirmDelete !== null} maxWidth="md" onClose={() => { setConfirmDelete(null) }}>
                        <div className="p-4 flex flex-col gap-2">
                            <h2 className="text-lg font-bold">Konfirmasi Penghapusan</h2>
                            <p className="mt-2 text-sm text-gray-600">
                                {`Hapus Suket ${confirmDelete.document_number}?`}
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
                {setUseQRScanner && (
                    <Modal show={useQRScanner} maxWidth="md" onClose={() => { setUseQRScanner(false) }}>
                        <div className="p-4 flex flex-col gap-2">
                            <QRScanner
                                fps={10}
                                qrbox={250}
                                disableFlip={false}
                                qrCodeSuccessCallback={(decodedText, _) => {
                                    handleSearch(decodedText);
                                }}
                            />
                        </div>
                    </Modal>
                )}
                <Card>
                    <CardContent className="p-6">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>#</TableHead>
                                    <TableHead>Nomor Surat</TableHead>
                                    <TableHead>Template</TableHead>
                                    <TableHead>Dibuat Oleh</TableHead>
                                    <TableHead>Waktu</TableHead>
                                    <TableHead>Aksi</TableHead>
                                </TableRow>
                            </TableHeader>

                            <TableBody>
                                {items.data.map((row, i) => (
                                    <TableRow key={row.id}>
                                        <TableCell>{items.from + i}</TableCell>
                                        <TableCell>{row.document_number}</TableCell>
                                        <TableCell>{row.template?.name}</TableCell>
                                        <TableCell>{row.user?.name}</TableCell>
                                        <TableCell>{formatDate(row.updated_at)}</TableCell>

                                        <TableCell className="flex gap-2">
                                            <Button
                                                variant="outline"
                                                onClick={() => handlePrintSuket(row.id)}
                                            >
                                                Cetak
                                            </Button>

                                            <Link href={`/suket/${row.id}/edit`}>
                                                <Button
                                                    variant="outline"
                                                >Edit</Button>
                                            </Link>

                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={() => setConfirmDelete(row)}
                                            >
                                                Hapus
                                            </Button>
                                        </TableCell>

                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        {items.last_page !== 1 && (
                            <Pagination current_page={items.current_page} last_page={items.last_page} />
                        )}
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
