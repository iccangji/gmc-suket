import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import { useState } from "react";
import TextInput from "@/Components/TextInput";
import { XCircleIcon } from "lucide-react";

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        key: "",
        label: "",
        items: []
    });

    const [value, setValue] = useState("");

    const addItem = () => {
        if (!value) return;
        setData("items", [...data.items, value]);
        setValue("");
    };

    const submit = (e) => {
        e.preventDefault();
        post('/menu-pilihan');
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Menu Pilihan"}
        >
            <Head title="Tambah Menu Pilihan" />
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
                {errors.token && (
                    <div className="p-3 bg-red-200 text-red-900 rounded-lg mb-4 flex items-center">
                        <XCircleIcon className="mr-2" />
                        {errors.token}
                    </div>
                )}
                <Card>
                    <CardHeader>
                        <CardTitle>Tambah Menu Pilihan</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">

                        <form onSubmit={submit} className="space-y-4">

                            <div>
                                <InputLabel className="block font-semibold">Label</InputLabel>
                                <TextInput
                                    className="w-full"
                                    value={data.label}
                                    onChange={(e) => {
                                        setData("label", e.target.value);
                                        setData("key", e.target.value.toLowerCase().replace(/\s+/g, '_'));
                                    }}
                                />
                                {errors.label && <p className="text-red-500">{errors.label}</p>}
                            </div>

                            <div>
                                <InputLabel>Key</InputLabel>
                                <TextInput
                                    className="w-full"
                                    value={data.key}
                                    onChange={(e) => setData("key", e.target.value)}
                                />
                                {errors.key && <p className="text-red-500">{errors.key}</p>}
                            </div>

                            <div>
                                <InputLabel className="block font-semibold">Pilihan</InputLabel>

                                <div className="flex gap-2">
                                    <TextInput
                                        className="border p-2 w-full rounded"
                                        value={value}
                                        onChange={(e) => setValue(e.target.value)}
                                    />
                                    <PrimaryButton type="button" onClick={addItem}>Tambah</PrimaryButton>
                                </div>

                                <ul className="mt-2">
                                    {data.items.map((item, idx) => (
                                        <li key={idx} className="bg-gray-100 p-1 rounded mb-1 flex justify-between items-center">
                                            {item}
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setData("items", data.items.filter((_, i) => i !== idx));
                                                }}
                                            >
                                                Hapus
                                            </Button>
                                        </li>
                                    ))}
                                </ul>

                                {errors.items && <p className="text-red-500">{errors.items}</p>}
                            </div>

                            <div className="flex gap-3">
                                <PrimaryButton type="submit" disabled={processing}>
                                    Simpan
                                </PrimaryButton>

                                <Link href="/menu-pilihan">
                                    <Button variant="outline">Kembali</Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
