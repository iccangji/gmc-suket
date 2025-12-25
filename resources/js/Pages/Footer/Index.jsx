import { useForm, Link } from "@inertiajs/react";
import { Button } from "@/Components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import QuillEditor from "@/Components/QuillEditor";
import { CheckCircleIcon, XCircleIcon } from "lucide-react";
import TokenModal from "@/Components/TokenModal";
import { useState } from "react";

export default function Index({ auth, footer: initialFooter }) {
    const [showTokenModal, setShowTokenModal] = useState(false);
    const { data: footer, setData, put, processing, errors } = useForm({
        html_content: initialFooter.html_content || "",
        delta: initialFooter.delta || "",
        token: null
    });
    const footerVariables = [
        { key: "tanggal_buat", label: "Tanggal Dibuat" },
        { key: "user_buat", label: "Dibuat Oleh" },
        { key: "tanggal_saat_ini", label: "tanggal_saat_ini" },
        { key: "user_cetak", label: "dicetak_oleh" }
    ]

    const submit = (e) => {
        e.preventDefault();
        setShowTokenModal(true);
    };

    const updateFooter = () => {
        put(`/footer/${initialFooter.id}`);
        setShowTokenModal(false);
        setData("token", null)
    }

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={"Footer"}
        >
            <Head title="Footer" />
            {showTokenModal && (
                <TokenModal
                    show={showTokenModal}
                    onClose={() => {
                        setData("token", null);
                        setShowTokenModal(false);
                    }}
                    onChange={(token) => setData("token", token)}
                    token={footer.token}
                    onSubmit={updateFooter}
                    alert={errors.token ? true : false}
                    processing={processing}
                />
            )}
            <div className="max-w-7xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle>Edit Footer</CardTitle>
                    </CardHeader>

                    <CardContent className="space-y-5">
                        <form
                            onSubmit={submit}
                            className="space-y-4"
                            onKeyDown={(e) => {
                                if (e.key == "Enter") {
                                    e.preventDefault();
                                }
                            }}
                        >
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
                            <div className="w-full md:w-4/5">
                                <InputLabel className="font-medium">
                                    HTML Footer
                                </InputLabel>

                                <QuillEditor
                                    isTemplate={false}
                                    value={footer.delta ? JSON.parse(footer.delta) : null}
                                    onChange={(val) => {
                                        setData("delta", JSON.stringify(val.delta));
                                        setData("html_content", val.html);
                                        console.log(val.delta); // DEBUG DELTA
                                    }}
                                    variables={footerVariables}
                                />

                                {errors.html_content && (
                                    <p className="text-red-500 text-sm">
                                        {errors.html_content}
                                    </p>
                                )}

                                {errors.variables && (
                                    <p className="text-red-500 text-sm">
                                        {errors.variables}
                                    </p>
                                )}

                                <p className="text-sm text-gray-500 mt-2">
                                    Gunakan format{" "}
                                    <code>{"{{nama_variabel}}"}</code>
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <PrimaryButton
                                    type="submit"
                                    disabled={processing}
                                >
                                    Simpan
                                </PrimaryButton>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AuthenticatedLayout>
    );
}
