import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Button } from '@/Components/ui/button';
import PrimaryButton from '@/Components/PrimaryButton';

export default function Show({ auth, pdf_url }) {
    console.log(pdf_url);

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Suket"}
        >
            <Head title="Buat Suket" />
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
                <Card>
                    <CardHeader>
                        <CardTitle>Cetak Suket</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <a href={`${pdf_url}`} target="_blank" className="mb-4 inline-block">
                            <PrimaryButton>
                                Download PDF
                            </PrimaryButton>
                        </a>
                        <iframe
                            src={pdf_url}
                            className="w-full h-[800px] border rounded"
                        ></iframe>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
