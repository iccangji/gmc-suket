import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import { XCircleIcon } from "lucide-react";
export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        position: "",
        number_id: "",
        number_id_type: "",
        signature_image: null
    });


    const submit = (e) => {
        e.preventDefault();
        post("/otoritas");
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Otoritas"}
        >
            <Head title="Otoritas" />
            <div className="max-w-7xl mx-auto">
                {errors.token && (
                    <div className="p-3 bg-red-200 text-red-900 rounded-lg mb-4 flex items-center">
                        <XCircleIcon className="mr-2" />
                        {errors.token}
                    </div>
                )}
                <Card>
                    <CardHeader>
                        <CardTitle>Tambah Otoritas</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <InputLabel htmlFor="name" value="Nama" />
                                <Input
                                    value={data.name}
                                    onChange={(e) => setData("name", e.target.value)}
                                    className=""
                                />
                                {errors.name && (
                                    <p className="text-red-500 text-sm">{errors.name}</p>
                                )}
                            </div>

                            <div>
                                <InputLabel htmlFor="position" value="Posisi" />
                                <Input
                                    value={data.position}
                                    onChange={(e) => setData("position", e.target.value)}
                                    className=""
                                />
                                {errors.position && (
                                    <p className="text-red-500 text-sm">{errors.position}</p>
                                )}
                            </div>

                            <div>
                                <InputLabel htmlFor="number_id" value="Nomor Identitas" />
                                <Input
                                    value={data.number_id}
                                    onChange={(e) => setData("number_id", e.target.value)}
                                    className=""
                                />
                                {errors.position && (
                                    <p className="text-red-500 text-sm">{errors.position}</p>
                                )}
                            </div>

                            <div>
                                <InputLabel htmlFor="number_id_type" value="Jenis Nomor Identitas" />
                                <Input
                                    value={data.number_id_type}
                                    onChange={(e) => setData("number_id_type", e.target.value)}
                                    className=""
                                />
                                {errors.position && (
                                    <p className="text-red-500 text-sm">{errors.position}</p>
                                )}
                            </div>

                            <div>
                                <InputLabel htmlFor="signature_image" value="Foto Tanda Tangan" />
                                <div className="flex flex-col gap-3">
                                    {data.signature_image && (
                                        <img className="h-40 w-80 object-cover border rounded-lg" src={data.signature_image ? URL.createObjectURL(data.signature_image) : ""} alt="preview gambar" />
                                    )}
                                    <Button onClick={(e) => {
                                        e.preventDefault()
                                        const input = document.createElement('input');
                                        input.setAttribute('type', 'file');
                                        input.onchange = (e) => {
                                            const file = e.target.files[0];
                                            setData("signature_image", file);
                                        }
                                        input.click();
                                    }}
                                        disabled={processing}
                                        className="h-10 w-32"
                                        variant="outline"
                                    >
                                        {data.signature_image ? "Ganti Gambar" : "Unggah Gambar"}
                                    </Button>
                                </div>
                                {errors.signature_image && (
                                    <p className="text-red-500 text-sm">{errors.signature_image}</p>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <PrimaryButton type="submit" disabled={processing}>
                                    Simpan
                                </PrimaryButton>

                                <Link href="/otoritas">
                                    <Button variant="outline" type="button">Kembali</Button>
                                </Link>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
