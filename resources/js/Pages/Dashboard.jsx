import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { formatDate } from '@/lib/utils';
import PrimaryButton from '@/Components/PrimaryButton';
import { ArrowRightIcon, ChevronRight, ChevronRightIcon } from 'lucide-react';
import { Button } from '@/Components/ui/button';

export default function Dashboard({ auth, suket, count }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header="Dashboard"
        >
            <Head title="Dashboard" />
            <Card className="mb-4">
                <CardHeader>
                    <CardTitle className="font-semibold">{`Selamat Datang, ${auth.user.name}! 👋`}</CardTitle>
                </CardHeader>
            </Card>
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-4">
                <div className="grid grid-cols-2 md:grid-cols-1 gap-4 grow md:w-1/3">
                    <StatCard title="Total Suket" value={count.suket} />
                    <StatCard title="Template" value={count.template} />
                    <StatCard title="Menu Pilihan" value={count.choice} />
                    <StatCard title="Otoritas" value={count.otoritas} />
                </div>
                <Card className="p-0">
                    <CardHeader>
                        <CardTitle>
                            Suket Terbaru
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        {suket.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                Belum ada dokumen suket.
                            </p>
                        ) : (
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>#</TableHead>
                                        <TableHead>Nomor Surat</TableHead>
                                        <TableHead>Template</TableHead>
                                        <TableHead>Dibuat Oleh</TableHead>
                                        <TableHead>Waktu</TableHead>
                                    </TableRow>
                                </TableHeader>

                                <TableBody>
                                    {suket.map((row, i) => (
                                        <TableRow key={row.id}>
                                            <TableCell>{i + 1}</TableCell>
                                            <TableCell>{row.document_number}</TableCell>
                                            <TableCell>{row.template?.name}</TableCell>
                                            <TableCell>{row.user?.name}</TableCell>
                                            <TableCell>{formatDate(row.updated_at)}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        )}
                        <div className="w-full flex justify-end mt-2">
                            <Link href={'/suket'}>
                                <Button variant='link' className='flex gap-2'>
                                    Lihat Selengkapnya
                                    <ArrowRightIcon className='w-4 h-4' />
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}

function StatCard({ title, value }) {
    return (
        <Card>
            <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="text-3xl font-bold pl-2">
                    {value}
                </div>
            </CardContent>
        </Card>
    );
}