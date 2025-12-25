import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import { useEffect, useState } from "react";
import { EyeIcon, EyeOffIcon, UserCircle2Icon, XCircleIcon } from "lucide-react";
import TokenModal from "@/Components/TokenModal";
export default function Edit({ auth, user }) {
    const [showTokenModal, setShowTokenModal] = useState(false);
    const [seekPassword, setSeekPassword] = useState(false);
    const { data, setData, post, processing, errors } = useForm({
        name: user.name,
        username: user.username,
        phone: user.phone,
        password: user.password,
        photo: null,
        token: null
    });


    const submit = (e) => {
        e.preventDefault();
        setShowTokenModal(true);
    };

    const updateUser = () => {
        post(`/user/${user.id}/edit`);
        setShowTokenModal(false);
        setData("token", null)
    }


    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"User"}
        >
            <Head title="User" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setData("token", null);
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setData("token", token)}
                    token={data.token}
                    onSubmit={updateUser}
                    alert={errors.token ? true : false}
                    processing={processing}
                />
            )}
            <div className="max-w-7xl mx-auto">
                {errors.token && (
                    <div className="p-3 bg-red-200 text-red-900 rounded-lg mb-4 flex items-center">
                        <XCircleIcon className="mr-2" />
                        {errors.token}
                    </div>
                )}
                <Card>
                    <CardHeader>
                        <CardTitle>Edit User</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    id="photo"
                                    onChange={(e) => setData("photo", e.target.files[0])}
                                />

                                <div className="flex flex-row gap-3 items-center">
                                    {data.photo ? (
                                        <img
                                            className="h-40 w-40 object-cover border rounded-full"
                                            src={URL.createObjectURL(data.photo)}
                                            alt="preview"
                                        />
                                    ) : user.photo ? (
                                        <img
                                            className="h-40 w-40 object-cover border rounded-full"
                                            src={`/storage/${user.photo}`}
                                            alt="preview"
                                        />
                                    ) : (
                                        <UserCircle2Icon className="h-40 w-40" />
                                    )}

                                    <Button onClick={(e) => {
                                        e.preventDefault()
                                        const input = document.createElement('input');
                                        input.setAttribute('type', 'file');
                                        input.onchange = (e) => {
                                            const file = e.target.files[0];
                                            setData("photo", file);
                                        }
                                        input.click();
                                    }}
                                        disabled={processing}
                                        className="h-10 w-32"
                                        variant="outline"
                                    >
                                        {data.photo ? "Ganti Gambar" : "Unggah Gambar"}
                                    </Button>
                                </div>
                                {errors.photo && (
                                    <p className="text-red-500 text-sm">{errors.photo}</p>
                                )}
                            </div>
                            <div>
                                <InputLabel htmlFor="username" value="Username" />
                                <Input
                                    value={data.username}
                                    onChange={(e) => setData("username", e.target.value)}
                                    className=""
                                />
                                {errors.username && (
                                    <p className="text-red-500 text-sm">{errors.username}</p>
                                )}
                            </div>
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
                                <InputLabel htmlFor="phone" value="Nomor HP" />
                                <Input
                                    value={data.phone}
                                    onChange={(e) => setData("phone", e.target.value)}
                                    className=""
                                />
                                {errors.phone && (
                                    <p className="text-red-500 text-sm">{errors.phone}</p>
                                )}
                            </div>

                            <div>
                                <InputLabel htmlFor="password" value="Ubah Password" />
                                <div className="relative">
                                    <Input
                                        id="password"
                                        value={data.password}
                                        onChange={(e) => setData("password", e.target.value)}
                                        type={seekPassword ? "text" : "password"}
                                        className={`pr-10 ${seekPassword ? "bg-gray-100" : ""}`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setSeekPassword(!seekPassword)}
                                        className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none focus:ring-0 cursor-pointer"
                                    >
                                        {seekPassword ? (
                                            <EyeOffIcon size={20} />
                                        ) : (
                                            <EyeIcon size={20} />
                                        )}
                                    </button>
                                </div>
                                {errors.password && (
                                    <p className="text-red-500 text-sm">{errors.password}</p>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <PrimaryButton type="submit" disabled={processing}>
                                    Simpan
                                </PrimaryButton>

                                <Link href="/user">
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